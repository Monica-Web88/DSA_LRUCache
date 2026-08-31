# 🗂️ LRU Cache
A JavaScript solution for building a **Least Recently Used (LRU) Cache** using a **Map**, which naturally preserves insertion order.

---

## 📌 Problem Statement
Design a cache with a fixed `capacity` that supports two operations:
* `get(key)` — return the value if the key exists, otherwise return `-1`.
* `put(key, value)` — insert or update the value. If the cache exceeds capacity, evict the **least recently used** item.

Every time a key is accessed (via `get` or `put`), it becomes the **most recently used** item.

### Example
```javascript
const cache = new LRUCache(2);

cache.put(1, 'a');        // cache: {1=a}
cache.put(2, 'b');        // cache: {1=a, 2=b}
cache.get(1);              // 'a' -> 1 becomes most recently used; cache: {2=b, 1=a}

cache.put(3, 'c');        // capacity exceeded -> evicts 2 (least recently used); cache: {1=a, 3=c}
cache.get(2);               // -1 (evicted)

cache.put(4, 'd');        // evicts 1; cache: {3=c, 4=d}
cache.get(1);               // -1 (evicted)
cache.get(3);               // 'c'
cache.get(4);               // 'd'
```

---

## 🔤 What is LRU?
**LRU (Least Recently Used)** is an eviction policy: when the cache is full and a new item needs to be added, the item that hasn't been used for the **longest time** gets removed first.

### Example
```text
Capacity = 2

put(1, 'a')  → {1=a}
put(2, 'b')  → {1=a, 2=b}
get(1)       → 1 is now most recently used → {2=b, 1=a}
put(3, 'c')  → 2 is least recently used → evicted → {1=a, 3=c}
```

---

## 🧠 Algorithm
1. Use a `Map` as the cache — JavaScript `Map`s preserve **insertion order**, which we exploit to track recency.
2. **`get(key)`**
   * If the key doesn't exist, return `-1`.
   * Otherwise, delete the key and re-insert it — this pushes it to the "most recently used" end of the `Map`.
   * Return its value.
3. **`put(key, value)`**
   * If the key already exists, delete it first (so it can be re-inserted at the most recently used position).
   * Insert the key-value pair — it lands at the end of the `Map`.
   * If the cache size now exceeds `capacity`, remove the **first** key in the `Map` (the least recently used one) using `cache.keys().next().value`.

---

## 💻 Code
```javascript
class LRUCache
{
    constructor(capacity)
    {
        this.cache = new Map();
        this.capacity = capacity;
    }
    get(key)
    {
        if(!this.cache.has(key))
            return -1;
        
        const value = this.cache.get(key);
        this.cache.delete(key);
        this.cache.set(key, value);
        return value;
    }
    put(key, value)
    {   
        if(this.cache.has(key))
        {
            this.cache.delete(key);
        }
         this.cache.set(key, value);
        if(this.cache.size > this.capacity)
        {
            const firstKey = this.cache.keys().next().value;
            this.cache.delete(firstKey);
        }
            
        
    }

}



const cache = new LRUCache(2);

cache.put(1, 'a');       // cache: {1=a}
cache.put(2, 'b');       // cache: {1=a, 2=b}
console.log(cache.get(1), "\n", cache); // 'a' -> 1 becomes most recently used; cache: {2=b, 1=a}

cache.put(3, 'c');       // capacity exceeded -> evicts 2 (least recently used); cache: {1=a, 3=c}
console.log(cache.get(2), "\n", cache);  // -1 (evicted)

cache.put(4, 'd');       // evicts 1; cache: {3=c, 4=d}
console.log(cache.get(1), "\n", cache);  // -1 (evicted)
console.log(cache.get(3), "\n", cache);  // 'c'
console.log(cache.get(4), "\n", cache);  // 'd'
```

---

## 📊 Complexity Analysis
Let:
* `n` = number of items currently in the cache (bounded by `capacity`)

### Time Complexity
`Map` operations (`get`, `set`, `delete`, and reading the first key) all run in constant time:
```text
get()  → O(1)
put()  → O(1)
```

### Overall Time Complexity
```text
O(1) per operation
```

---

## 💾 Space Complexity
The cache holds at most `capacity` key-value pairs at any time.

```text
O(capacity)
```
where:
* `capacity` = maximum number of items the cache can hold

---

## 📋 Complexity Summary

| Approach                  | Get      | Put      | Space          |
| -------------------------- | -------- | -------- | -------------- |
| Array + Linear Search       | O(n)     | O(n)     | O(capacity)    |
| Map (insertion order)       | **O(1)** | **O(1)** | **O(capacity)** |
