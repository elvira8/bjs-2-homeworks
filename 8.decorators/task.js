//Задача № 1
function cachingDecoratorNew(func) {
    let cache = [];
    return function(...args) {
        const hash = md5(args);
        const objectInCache = cache.find(item => item.hash === hash);
        if (objectInCache) {
            console.log("Из кеша: " + objectInCache.value);
            return "Из кеша: " + objectInCache.value;
        }
        const result = func(...args);
        if (cache.length < 5) {
            cache.push({ hash: hash, value: result });
        } else {
            cache.splice(0, 1);
            cache.push({ hash: hash, value: result });
        }
        console.log("Вычисляем: " + result);
        return "Вычисляем: " + result;
    }
}

//Задача № 2
function debounceDecoratorNew(func, delay) {
    let timeoutId = null;
    let isFirstCall = true;
    function wrapper(...args) {
        wrapper.allCount++;
        const context = this;
        if (isFirstCall) {
            func.call(this, ...args);
            isFirstCall = false;
            wrapper.count++;
            return;
        }
        if (timeoutId) {
            clearTimeout(timeoutId);
        }
        timeoutId = setTimeout(() => {
            func.call(context, ...args);
            wrapper.count++;
        }, delay);
    }
    wrapper.count = 0;
    wrapper.allCount = 0;
    return wrapper; 
}
