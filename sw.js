const CACHE_NAME = "ds-db-study-v3";
const ASSETS = [
  "./",
  "./index.html",
  "./style.css",
  "./app.js",
  "./labs.js",
  "./sql_sandbox.js",
  "./data_ds.js",
  "./data_db.js",
  "./manifest.json",
  "./images/ds_01_logic_vs_storage.png",
  "./images/ds_02_complexity_curves.png",
  "./images/ds_03_array_vs_linkedlist.png",
  "./images/ds_04_stack_queue.png",
  "./images/ds_05_kmp_next.png",
  "./images/ds_06_tree_basics.png",
  "./images/ds_07_traversal_huffman.png",
  "./images/ds_08_graph_mst.png",
  "./images/ds_09_dijkstra_aoe.png",
  "./images/ds_10_bst_avl_btree.png",
  "./images/ds_11_hash_sort.png",
  "./images/ds_12_expr_stack.png",
  "./images/ds_13_dfs_bfs_compare.png",
  "./images/ds_14_btree_vs_bplustree.png",
  "./images/db_01_three_schema.png",
  "./images/db_02_keys_integrity.png",
  "./images/db_03_rel_algebra.png",
  "./images/db_04_sql_order.png",
  "./images/db_05_sql_join_subquery.png",
  "./images/db_06_er_to_table.png",
  "./images/db_07_bad_table_anomalies.png",
  "./images/db_08_normalization.png",
  "./images/db_09_candidate_key_method.png",
  "./images/db_10_acid_anomalies_locks.png",
  "./images/db_11_serial_checkpoint.png",
  "./images/db_12_bplus_index_lookup.png",
  "./images/db_13_sql_null_traps.png",
  "./images/db_14_isolation_levels.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => {
      const fetchPromise = fetch(event.request).then((resp) => {
        if (resp && resp.status === 200 && resp.type === "basic") {
          const clone = resp.clone();
          caches.open(CACHE_NAME).then((c) => c.put(event.request, clone));
        }
        return resp;
      }).catch(() => cached);
      return cached || fetchPromise;
    })
  );
});
