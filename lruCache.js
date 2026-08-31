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



