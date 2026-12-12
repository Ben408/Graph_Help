(function(global) {
  // fileCache.js without query param "guids"

  var fileCacheJS = {

    /**
    * The pattern below, everything between {_{#guids}_} and {_{/guids}_} will be repeated for every item of the "guids" collection.
    * {_{.}_} (without _) will be replaced with the item of the collection "guids", which is defined in the "context", see JsFileCacheWriter.java
    * the result will look like this:
    * '4ef18c14-40ec-4443-b0a5-1c0d5c7b8702.html': createPromise(),
    * 'a26a1d7d-7f7f-488e-b5dc-be9830c07db6.html': createPromise(),
    * .....
    * 'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx.html': createPromise(),
    * for more info see https://mustache.github.io/
    */
    // 
    '162b38df-8f60-4d67-a194-035abf35ab18.html': createPromise(), 
    'dbdeee43-3b9c-4828-9158-16efd149b0e6.html': createPromise(), 
    'db63ceac-0d67-4738-823e-521e5d9b99dc.html': createPromise(), 
    '80fba6a9-f6d6-4fc6-8b8f-4fc73d4ba661.html': createPromise(), 
    'b75e7430-2ad6-4b72-9661-77797e666764.html': createPromise(), 
    '2f6f8cf1-c82e-4f2e-84c6-b79b77983645.html': createPromise(), 
    'cf0e1fc8-d1c5-4ee3-ac5f-97674b04fc44.html': createPromise(), 
    '169b1f99-57fd-4b23-9eab-983a5338da4c.html': createPromise(), 
    '5479b927-7dd7-46bc-b6b3-73a4daa2842e.html': createPromise(), 
    'b8114549-01bc-46c4-8fa3-bcc7664ab91b.html': createPromise(), 
    'bb4963c6-8d31-4e9c-93b6-caa679b5b85f.html': createPromise(), 
    '811f5f5d-9120-4d5a-b4c4-4e265bd63e92.html': createPromise(), 
    'f6ddaddf-619e-408d-af25-d0d57eb160c1.html': createPromise(), 
    '9879f383-9ea5-45a2-9995-594687d71142.html': createPromise(), 
    'b5f10445-ff95-4b40-a514-79236c508bad.html': createPromise(), 
    'dbdeee43-3b9c-4828-9158-16efd149b0e6_xref.html': createPromise(), 
    'c9de871d-28c9-477d-b456-8ac8437fb5bd_xref.html': createPromise(), 
    '41555fb1-6991-4bb0-ad46-86dd0a6b2be8.html': createPromise(), 
    '5abdb683-337a-4e90-b516-b4b4ae7caefe.html': createPromise(), 
    'bb4963c6-8d31-4e9c-93b6-caa679b5b85f_xref.html': createPromise(), 
    '02ba3680-8a74-4869-80c3-ab1cf8cd42ff_xref.html': createPromise(), 
    '4b67c583-aba1-4db2-9655-d61b66a0b6f6.html': createPromise(), 
    'af3394c8-0349-4975-bdb2-425d0fa83ad9.html': createPromise(), 
    '80fba6a9-f6d6-4fc6-8b8f-4fc73d4ba661_xref.html': createPromise(), 
    '02ba3680-8a74-4869-80c3-ab1cf8cd42ff.html': createPromise(), 
    'c9de871d-28c9-477d-b456-8ac8437fb5bd.html': createPromise(),  //<-- end of repeated part

    resolve: function fileCacheJSResolve(guid, content) {
      var promise = fileCacheJS[guid];

      if (!promise) {
        // log error
        return;
      }

      promise.resolve(content);
    }
  };

  function createPromise() {
    var resolve;
    var reject;

    var p = new Promise(function(res, rej) {
      resolve = res;
      reject = rej;
    });

    p.resolve = resolve;
    p.reject = reject;
    var then = p.then.bind(p);

    var listeners = [];

    p.onThen = function (listener) {
      listeners.push(listener);
    };

    p.then = function (success, failed) { // detect when called
      listeners.forEach(function (fn) {
        fn();
      });

      return then(success, failed);
    };

    return p;
  }


    /**
     * The pattern below, everything between {_{#batchPathNames}_} and {_{/batchPathNames}_} will be expanded to the array of string
     * using the content of the "batchPathNames" collection. The result will look like this:
     * batchPathNames = ['resources/fileCacheBatch_1.js', 'resources/fileCacheBatch_2.js', ...'resources/fileCacheBatch_N.js'];
     * see JsFileCacheWriter.java and https://mustache.github.io/
     */
  var batchPathNames = [
      // 
      'resources/fileCacheBatch_5.js', 
      'resources/fileCacheBatch_2.js', 
      'resources/fileCacheBatch_1.js', 
      'resources/fileCacheBatch_6.js', 
      'resources/fileCacheBatch_3.js', 
      'resources/fileCacheBatch_4.js'  //<--end of repeated part
      ];

    /**
     * The pattern below, everything between {_{#guidBatchMap}_} and {_{/guidBatchMap}_} will be expanded to the map of string to string
     * using the content of the "guidBatchMap" map. The result will look like this:
     * guidsBatchMap = {
     * '4ef18c14-40ec-4443-b0a5-1c0d5c7b8702.html' : 'resources/fileCacheBatch_1.js',
     * 'a26a1d7d-7f7f-488e-b5dc-be9830c07db6.html' : 'resources/fileCacheBatch_2.js',
     * ....
     * 'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx.html' : 'resources/fileCacheBatch_N.js'
     * };
     * see JsFileCacheWriter.java and https://mustache.github.io/
     */
  var guidsBatchMap = {
    // 
        '162b38df-8f60-4d67-a194-035abf35ab18.html' : 'resources/fileCacheBatch_1.js', 
        'dbdeee43-3b9c-4828-9158-16efd149b0e6.html' : 'resources/fileCacheBatch_1.js', 
        'db63ceac-0d67-4738-823e-521e5d9b99dc.html' : 'resources/fileCacheBatch_1.js', 
        '80fba6a9-f6d6-4fc6-8b8f-4fc73d4ba661.html' : 'resources/fileCacheBatch_1.js', 
        'b75e7430-2ad6-4b72-9661-77797e666764.html' : 'resources/fileCacheBatch_1.js', 
        '2f6f8cf1-c82e-4f2e-84c6-b79b77983645.html' : 'resources/fileCacheBatch_2.js', 
        'cf0e1fc8-d1c5-4ee3-ac5f-97674b04fc44.html' : 'resources/fileCacheBatch_2.js', 
        '169b1f99-57fd-4b23-9eab-983a5338da4c.html' : 'resources/fileCacheBatch_2.js', 
        '5479b927-7dd7-46bc-b6b3-73a4daa2842e.html' : 'resources/fileCacheBatch_2.js', 
        'b8114549-01bc-46c4-8fa3-bcc7664ab91b.html' : 'resources/fileCacheBatch_2.js', 
        'bb4963c6-8d31-4e9c-93b6-caa679b5b85f.html' : 'resources/fileCacheBatch_3.js', 
        '811f5f5d-9120-4d5a-b4c4-4e265bd63e92.html' : 'resources/fileCacheBatch_3.js', 
        'f6ddaddf-619e-408d-af25-d0d57eb160c1.html' : 'resources/fileCacheBatch_3.js', 
        '9879f383-9ea5-45a2-9995-594687d71142.html' : 'resources/fileCacheBatch_3.js', 
        'b5f10445-ff95-4b40-a514-79236c508bad.html' : 'resources/fileCacheBatch_3.js', 
        'dbdeee43-3b9c-4828-9158-16efd149b0e6_xref.html' : 'resources/fileCacheBatch_4.js', 
        'c9de871d-28c9-477d-b456-8ac8437fb5bd_xref.html' : 'resources/fileCacheBatch_4.js', 
        '41555fb1-6991-4bb0-ad46-86dd0a6b2be8.html' : 'resources/fileCacheBatch_4.js', 
        '5abdb683-337a-4e90-b516-b4b4ae7caefe.html' : 'resources/fileCacheBatch_4.js', 
        'bb4963c6-8d31-4e9c-93b6-caa679b5b85f_xref.html' : 'resources/fileCacheBatch_4.js', 
        '02ba3680-8a74-4869-80c3-ab1cf8cd42ff_xref.html' : 'resources/fileCacheBatch_5.js', 
        '4b67c583-aba1-4db2-9655-d61b66a0b6f6.html' : 'resources/fileCacheBatch_5.js', 
        'af3394c8-0349-4975-bdb2-425d0fa83ad9.html' : 'resources/fileCacheBatch_5.js', 
        '80fba6a9-f6d6-4fc6-8b8f-4fc73d4ba661_xref.html' : 'resources/fileCacheBatch_5.js', 
        '02ba3680-8a74-4869-80c3-ab1cf8cd42ff.html' : 'resources/fileCacheBatch_5.js', 
        'c9de871d-28c9-477d-b456-8ac8437fb5bd.html' : 'resources/fileCacheBatch_6.js' // <--end of repeated part
  };

  // must run only once

  var isCalled = false;

  function startCachingGuids(firstGuid) {
      if (isCalled) {
          return;
      } else {
          isCalled = true;
      }

    var batchPath = guidsBatchMap[firstGuid];

    getDocumentBatch(batchPath)
      .then(function () {
        // load the rest of batches

        batchPathNames
          .filter(function (batchName) {
            return batchPath !== batchName;
          })
          .forEach(function (batchPath) {
            getDocumentBatch(batchPath)
          });
      })
  }

   Object.keys(fileCacheJS)
    .filter(function (guid) {
      return !!fileCacheJS[guid].then;
    })
    .forEach(function (guid) {
      var p = fileCacheJS[guid];

      p.onThen(function () {
        startCachingGuids(guid);
      });
    });

  function getDocumentBatch(path) {
    var promise = createPromise();
    var script = document.createElement('script');

    script.src = path;
    script.async = true;
    script.onload = function () {
      promise.resolve();
    };

    script.onerror = function(err) {
      console.error(err);
      // handle error
      guids.forEach(function(guid) {
        fileCacheJS[guid].reject();
      });

      promise.reject();
    };

    document.body.appendChild(script);

    return promise;
  }

  global.__fileCacheJS = fileCacheJS;

  global.define(fileCacheJS);
})(window);
