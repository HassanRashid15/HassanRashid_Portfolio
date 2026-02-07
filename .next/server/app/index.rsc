1:"$Sreact.fragment"
3:I[69520,["/_next/static/chunks/64b59f99519fd9d9.js","/_next/static/chunks/1ec2e71624e968e4.js","/_next/static/chunks/4d7a35110db9edc9.js","/_next/static/chunks/47f14bc14019c866.js"],"Providers"]
4:I[51583,["/_next/static/chunks/64b59f99519fd9d9.js","/_next/static/chunks/1ec2e71624e968e4.js","/_next/static/chunks/4d7a35110db9edc9.js","/_next/static/chunks/47f14bc14019c866.js"],"AnimatedBackground"]
5:I[48933,["/_next/static/chunks/55b7bbabbc3d0143.js","/_next/static/chunks/4951be6a16b13b35.js"],"default"]
6:I[56357,["/_next/static/chunks/55b7bbabbc3d0143.js","/_next/static/chunks/4951be6a16b13b35.js"],"default"]
7:I[16066,["/_next/static/chunks/64b59f99519fd9d9.js","/_next/static/chunks/1ec2e71624e968e4.js","/_next/static/chunks/4d7a35110db9edc9.js","/_next/static/chunks/47f14bc14019c866.js","/_next/static/chunks/8902efc13b115988.js"],"default"]
8:I[94597,["/_next/static/chunks/55b7bbabbc3d0143.js","/_next/static/chunks/4951be6a16b13b35.js"],"ClientPageRoot"]
9:I[26746,["/_next/static/chunks/64b59f99519fd9d9.js","/_next/static/chunks/1ec2e71624e968e4.js","/_next/static/chunks/4d7a35110db9edc9.js","/_next/static/chunks/47f14bc14019c866.js","/_next/static/chunks/430ac7b59e8befd7.js","/_next/static/chunks/38e24e1be74d7812.js","/_next/static/chunks/262624a0a9d3ade5.js","/_next/static/chunks/b69221ff4cba6fa7.js"],"default"]
13:I[95169,["/_next/static/chunks/55b7bbabbc3d0143.js","/_next/static/chunks/4951be6a16b13b35.js"],"default"]
:HL["/_next/static/chunks/c11e6482ebe32be7.css","style"]
:HL["/_next/static/chunks/31a3f0390d6a352a.css","style"]
:HL["/_next/static/media/0c89a48fa5027cee-s.p.4564287c.woff2","font",{"crossOrigin":"","type":"font/woff2"}]
:HL["/_next/static/media/137e738a3044ae84-s.p.238dcd1b.woff2","font",{"crossOrigin":"","type":"font/woff2"}]
:HL["/_next/static/media/186c8edb2e53be7f-s.p.c99fd3fd.woff2","font",{"crossOrigin":"","type":"font/woff2"}]
:HL["/_next/static/media/70bc3e132a0a741e-s.p.15008bfb.woff2","font",{"crossOrigin":"","type":"font/woff2"}]
:HL["/_next/static/media/83afe278b6a6bb3c-s.p.3a6ba036.woff2","font",{"crossOrigin":"","type":"font/woff2"}]
:HL["/_next/static/media/a3c73b24938559c3-s.p.bab49f4c.woff2","font",{"crossOrigin":"","type":"font/woff2"}]
:HL["/_next/static/media/b0314869316c713e-s.p.7f8a9a26.woff2","font",{"crossOrigin":"","type":"font/woff2"}]
:HL["/_next/static/media/fb30396e64817371-s.p.f046f548.woff2","font",{"crossOrigin":"","type":"font/woff2"}]
:HL["/_next/static/chunks/72713fc94c54409a.css","style"]
2:T4b8,
              html.welcome-loading .main-content-wrapper,
              html.welcome-loading .global-bg-container {
                display: none !important;
              }
              #welcome-screen-static {
                position: fixed;
                inset: 0;
                z-index: 99;
                background: white;
                display: none;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                font-family: sans-serif;
              }
              #welcome-screen-static.dark {
                background: #0a0a0a;
              }
              #welcome-screen-static.dark .static-hello {
                color: white;
              }
              html.welcome-loading #welcome-screen-static {
                display: flex;
              }
              .static-hello {
                font-size: 5rem;
                font-weight: 600;
                color: black;
                letter-spacing: -0.02em;
                font-family: 'Bai Jamjuree', sans-serif;
              }
              #welcome-screen-static.dark .static-hello {
                color: white;
              }
            0:{"P":null,"b":"xW1qDqLzfNTFmnkHY6Uph","c":["",""],"q":"","i":false,"f":[[["",{"children":["__PAGE__",{}]},"$undefined","$undefined",true],[["$","$1","c",{"children":[[["$","link","0",{"rel":"stylesheet","href":"/_next/static/chunks/c11e6482ebe32be7.css","precedence":"next","crossOrigin":"$undefined","nonce":"$undefined"}],["$","link","1",{"rel":"stylesheet","href":"/_next/static/chunks/31a3f0390d6a352a.css","precedence":"next","crossOrigin":"$undefined","nonce":"$undefined"}],["$","script","script-0",{"src":"/_next/static/chunks/64b59f99519fd9d9.js","async":true,"nonce":"$undefined"}],["$","script","script-1",{"src":"/_next/static/chunks/1ec2e71624e968e4.js","async":true,"nonce":"$undefined"}],["$","script","script-2",{"src":"/_next/static/chunks/4d7a35110db9edc9.js","async":true,"nonce":"$undefined"}],["$","script","script-3",{"src":"/_next/static/chunks/47f14bc14019c866.js","async":true,"nonce":"$undefined"}]],["$","html",null,{"lang":"en","suppressHydrationWarning":true,"children":[["$","head",null,{"children":[["$","script",null,{"dangerouslySetInnerHTML":{"__html":"\n              (function () {\n                const wasShown = localStorage.getItem('welcomeScreenShown') === 'true';\n                if (!wasShown && window.location.pathname === '/') {\n                  document.documentElement.classList.add('welcome-loading');\n                  const theme = localStorage.getItem('theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');\n                  document.addEventListener('DOMContentLoaded', function() {\n                    const staticScreen = document.getElementById('welcome-screen-static');\n                    if (staticScreen && theme === 'dark') {\n                      staticScreen.classList.add('dark');\n                    }\n                  });\n                }\n              })();\n            "}}],["$","style",null,{"suppressHydrationWarning":true,"dangerouslySetInnerHTML":{"__html":"$2"}}]]}],["$","body",null,{"className":"space_grotesk_154b09cb-module__lmdqzG__variable jetbrains_mono_d5591ac2-module__D88TVW__variable bai_jamjuree_3fb241b5-module__8cfoca__variable font-sans antialiased bg-background text-foreground","children":["$","$L3",null,{"children":[["$","div",null,{"className":"global-bg-container","children":["$","$L4",null,{}]}],["$","div",null,{"id":"root","className":"relative z-10","children":["$","$L5",null,{"parallelRouterKey":"children","error":"$undefined","errorStyles":"$undefined","errorScripts":"$undefined","template":["$","$L6",null,{}],"templateStyles":"$undefined","templateScripts":"$undefined","notFound":[["$","$L7",null,{}],[]],"forbidden":"$undefined","unauthorized":"$undefined"}]}]]}]}]]}]]}],{"children":[["$","$1","c",{"children":[["$","$L8",null,{"Component":"$9","serverProvidedParams":{"searchParams":{},"params":{},"promises":["$@a","$@b"]}}],["$Lc","$Ld","$Le","$Lf","$L10"],"$L11"]}],{},null,false,false]},null,false,false],"$L12",false]],"m":"$undefined","G":["$13",[]],"S":true}
14:I[26592,["/_next/static/chunks/55b7bbabbc3d0143.js","/_next/static/chunks/4951be6a16b13b35.js"],"OutletBoundary"]
15:"$Sreact.suspense"
17:I[26592,["/_next/static/chunks/55b7bbabbc3d0143.js","/_next/static/chunks/4951be6a16b13b35.js"],"ViewportBoundary"]
19:I[26592,["/_next/static/chunks/55b7bbabbc3d0143.js","/_next/static/chunks/4951be6a16b13b35.js"],"MetadataBoundary"]
c:["$","link","0",{"rel":"stylesheet","href":"/_next/static/chunks/72713fc94c54409a.css","precedence":"next","crossOrigin":"$undefined","nonce":"$undefined"}]
d:["$","script","script-0",{"src":"/_next/static/chunks/430ac7b59e8befd7.js","async":true,"nonce":"$undefined"}]
e:["$","script","script-1",{"src":"/_next/static/chunks/38e24e1be74d7812.js","async":true,"nonce":"$undefined"}]
f:["$","script","script-2",{"src":"/_next/static/chunks/262624a0a9d3ade5.js","async":true,"nonce":"$undefined"}]
10:["$","script","script-3",{"src":"/_next/static/chunks/b69221ff4cba6fa7.js","async":true,"nonce":"$undefined"}]
11:["$","$L14",null,{"children":["$","$15",null,{"name":"Next.MetadataOutlet","children":"$@16"}]}]
12:["$","$1","h",{"children":[null,["$","$L17",null,{"children":"$L18"}],["$","div",null,{"hidden":true,"children":["$","$L19",null,{"children":["$","$15",null,{"name":"Next.Metadata","children":"$L1a"}]}]}],["$","meta",null,{"name":"next-size-adjust","content":""}]]}]
a:{}
b:"$0:f:0:1:1:children:0:props:children:0:props:serverProvidedParams:params"
18:[["$","meta","0",{"charSet":"utf-8"}],["$","meta","1",{"name":"viewport","content":"width=device-width, initial-scale=1"}]]
16:null
1a:[["$","title","0",{"children":"Hire Hassan - Frontend Developer and Designer Consultant | Portfolio"}],["$","meta","1",{"name":"description","content":"Personal portfolio showcasing projects, skills, and professional work by Hassan Rashid"}],["$","meta","2",{"name":"author","content":"Hassan Rashid"}],["$","meta","3",{"property":"og:title","content":"Aura Portfolio - Hassan Rashid"}],["$","meta","4",{"property":"og:description","content":"Personal portfolio showcasing projects, skills, and professional work by Hassan Rashid"}],["$","meta","5",{"property":"og:image","content":"http://localhost:3000/Assets/Images/og-image.jpg"}],["$","meta","6",{"property":"og:type","content":"website"}],["$","meta","7",{"name":"twitter:card","content":"summary_large_image"}],["$","meta","8",{"name":"twitter:site","content":"@HassanRashid15"}],["$","meta","9",{"name":"twitter:title","content":"Aura Portfolio - Hassan Rashid"}],["$","meta","10",{"name":"twitter:description","content":"Personal portfolio showcasing projects, skills, and professional work by Hassan Rashid"}],["$","meta","11",{"name":"twitter:image","content":"http://localhost:3000/Assets/Images/og-image.jpg"}]]
