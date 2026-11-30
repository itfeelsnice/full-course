
let cache1 = "cache41";

list1 = ["../static/cmd1.css", "../static/css1.css", "../static/css4.css", "../static/error2.css", "../static/git1.css",
    "../static/html1.css", "../static/js1.css", "../static/network1.css", "../static/python1.css", "../static/sql1.css",
    "../static/js1.js", "../static/js2.js",  "../templates/error1.html", "../templates/cmd1.html", "../templates/css1.html",
    "../templates/git1.html", "../templates/html1.html", "../templates/html2.html", "../templates/javascript2.html",
    "../templates/network1.html", "../templates/python1.html", "../templates/sql1.html", "../static/images1/add2.png",
    "../static/images1/animation1.png", "../static/images1/arp1.png", "../static/images1/body1.png", "../static/images1/cd1.png",
    "../static/images1/copy1.png", "../static/images1/create1.png", "../static/images1/del.png", "../static/images1/dom1.png",
    "../static/images1/example1.png", "../static/images1/example2.png", "../static/images1/example3.png", "../static/images1/example4.png",
    "../static/images1/example5.png", "../static/images1/exit1.png", "../static/images1/final1.png", 
    "../static/images1/folder1.png", "../static/images1/font1.png", "../static/images1/for1.png", "../static/images1/func2.png",
    "../static/images1/function1.png", "../static/images1/h11.png", "../static/images1/idea1.png", "../static/images1/if1.png",
    "../static/images1/ifelse.png", "../static/images1/inp1.png", "../static/images1/ip1.png", "../static/images1/ip2.png",
    "../static/images1/list1.png", "../static/images1/list2.png", "../static/images1/list3.png", "../static/images1/mod1.png",
    "../static/images1/net1.png", "../static/images1/position1.png", "../static/images1/pseudo2.png", "../static/images1/push1.png",
    "../static/images1/size1.png", "../static/images1/status1.png", "../static/images1/table1.png", "../static/images1/tcp1.png",
    "../static/images1/try1.png", "../static/images1/try2.png", "../static/images1/udp1.png", "../static/images1/var3.png",
    "../static/images1/variables2.png", "../static/images1/whilefor1.png",
]

self.addEventListener("install", e =>{
    e.waitUntil(
        caches.open(cache1).then(add1 =>{
            add1.addAll(list1)
        })
    );
});

self.addEventListener("fetch", e =>{
    e.respondWith(
        caches.match(e.request).then(give1 =>{
            if(give1){
                return give1
            }
            return fetch(e.request)
        })
    )
})










