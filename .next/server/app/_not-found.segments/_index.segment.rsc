1:"$Sreact.fragment"
3:I[69520,["/_next/static/chunks/47098595fb407194.js","/_next/static/chunks/1ec2e71624e968e4.js","/_next/static/chunks/4d7a35110db9edc9.js","/_next/static/chunks/47f14bc14019c866.js","/_next/static/chunks/4951be6a16b13b35.js"],"Providers"]
4:I[51583,["/_next/static/chunks/47098595fb407194.js","/_next/static/chunks/1ec2e71624e968e4.js","/_next/static/chunks/4d7a35110db9edc9.js","/_next/static/chunks/47f14bc14019c866.js","/_next/static/chunks/4951be6a16b13b35.js"],"AnimatedBackground"]
5:I[48933,["/_next/static/chunks/47098595fb407194.js","/_next/static/chunks/1ec2e71624e968e4.js","/_next/static/chunks/4d7a35110db9edc9.js","/_next/static/chunks/47f14bc14019c866.js","/_next/static/chunks/4951be6a16b13b35.js"],"default"]
6:I[56357,["/_next/static/chunks/47098595fb407194.js","/_next/static/chunks/1ec2e71624e968e4.js","/_next/static/chunks/4d7a35110db9edc9.js","/_next/static/chunks/47f14bc14019c866.js","/_next/static/chunks/4951be6a16b13b35.js"],"default"]
7:I[16066,["/_next/static/chunks/47098595fb407194.js","/_next/static/chunks/1ec2e71624e968e4.js","/_next/static/chunks/4d7a35110db9edc9.js","/_next/static/chunks/47f14bc14019c866.js","/_next/static/chunks/4951be6a16b13b35.js","/_next/static/chunks/9c0fab5d93142063.js"],"default"]
:HL["/_next/static/chunks/c11e6482ebe32be7.css","style"]
:HL["/_next/static/chunks/31a3f0390d6a352a.css","style"]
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
            0:{"buildId":"xW1qDqLzfNTFmnkHY6Uph","rsc":["$","$1","c",{"children":[[["$","link","0",{"rel":"stylesheet","href":"/_next/static/chunks/c11e6482ebe32be7.css","precedence":"next"}],["$","link","1",{"rel":"stylesheet","href":"/_next/static/chunks/31a3f0390d6a352a.css","precedence":"next"}],["$","script","script-0",{"src":"/_next/static/chunks/47098595fb407194.js","async":true}],["$","script","script-1",{"src":"/_next/static/chunks/1ec2e71624e968e4.js","async":true}],["$","script","script-2",{"src":"/_next/static/chunks/4d7a35110db9edc9.js","async":true}],["$","script","script-3",{"src":"/_next/static/chunks/47f14bc14019c866.js","async":true}],["$","script","script-4",{"src":"/_next/static/chunks/4951be6a16b13b35.js","async":true}]],["$","html",null,{"lang":"en","suppressHydrationWarning":true,"children":[["$","head",null,{"children":[["$","script",null,{"dangerouslySetInnerHTML":{"__html":"\n              (function () {\n                const wasShown = localStorage.getItem('welcomeScreenShown') === 'true';\n                if (!wasShown && window.location.pathname === '/') {\n                  document.documentElement.classList.add('welcome-loading');\n                  const theme = localStorage.getItem('theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');\n                  document.addEventListener('DOMContentLoaded', function() {\n                    const staticScreen = document.getElementById('welcome-screen-static');\n                    if (staticScreen && theme === 'dark') {\n                      staticScreen.classList.add('dark');\n                    }\n                  });\n                }\n              })();\n            "}}],["$","style",null,{"suppressHydrationWarning":true,"dangerouslySetInnerHTML":{"__html":"$2"}}]]}],["$","body",null,{"className":"space_grotesk_154b09cb-module__lmdqzG__variable jetbrains_mono_d5591ac2-module__D88TVW__variable bai_jamjuree_3fb241b5-module__8cfoca__variable font-sans antialiased bg-background text-foreground","children":["$","$L3",null,{"children":[["$","div",null,{"className":"global-bg-container","children":["$","$L4",null,{}]}],["$","div",null,{"id":"root","className":"relative z-10","children":["$","$L5",null,{"parallelRouterKey":"children","template":["$","$L6",null,{}],"notFound":[["$","$L7",null,{}],[]]}]}]]}]}]]}]]}],"loading":null,"isPartial":false}
