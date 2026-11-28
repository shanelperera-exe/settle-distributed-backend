import psycopg2
import time
import logging
from typing import Dict, Any, List

logger = logging.getLogger(__name__)

def get_db_metrics(
    host: str,
    port: int,
    user: str,
    password: str,
    dbname: str,
    role: str = "FOLLOWER DB",
) -> Dict[str, Any]:
    try:
        start = time.perf_counter()
        conn = psycopg2.connect(host=host, port=port, user=user, password=password, dbname=dbname, connect_timeout=2)
        conn.autocommit = True
        cur = conn.cursor()

        # Real DB round-trip query latency in ms
        cur.execute("SELECT 1;")
        cur.fetchone()
        latency_ms = round((time.perf_counter() - start) * 1000, 2)

        # Connections
        cur.execute("SELECT count(*) FROM pg_stat_activity WHERE backend_type = 'client backend';")
        connections = cur.fetchone()[0]

        # Total committed + rolled-back transactions
        cur.execute("SELECT sum(xact_commit + xact_rollback) FROM pg_stat_database;")
        tps = cur.fetchone()[0] or 0

        # Actual PostgreSQL storage size in MB
        cur.execute("SELECT sum(pg_database_size(datname)) FROM pg_database;")
        storage_bytes = float(cur.fetchone()[0] or 0)
        storage_mb = round(storage_bytes / (1024 ** 2), 2)

        cur.close()
        conn.close()

        return {
            "id": host,
            "role": role,
            "status": "HEALTHY",
            "connections": connections,
            "storage": storage_mb,
            "tps": float(tps),
            "latency": latency_ms,
        }
    except Exception as e:
        logger.error(f"Failed to fetch metrics for {host}: {e}")
        return {
            "id": host,
            "role": "UNKNOWN",
            "status": "DOWN",
            "connections": 0,
            "storage": 0.0,
            "tps": 0.0,
            "latency": 0.0,
        }

def get_slow_queries(host: str, port: int, user: str, password: str, dbname: str) -> List[Dict[str, Any]]:
    try:
        conn = psycopg2.connect(host=host, port=port, user=user, password=password, dbname=dbname, connect_timeout=2)
        conn.autocommit = True
        cur = conn.cursor()
        
        cur.execute("""
            SELECT pid, query, state, extract(epoch from now() - query_start) as duration 
            FROM pg_stat_activity 
            WHERE state != 'idle' 
              AND query NOT ILIKE '%pg_stat_activity%'
              AND extract(epoch from now() - query_start) > 0.001
            ORDER BY duration DESC 
            LIMIT 5;
        """)
        
        queries = []
        for row in cur.fetchall():
            queries.append({
                "id": str(row[0]),
                "node": host,
                "query": row[1],
                "state": row[2],
                "duration": int(row[3] * 1000) if row[3] else 0 # duration in ms
            })
            
        cur.close()
        conn.close()
        return queries
    except Exception:
        return []
