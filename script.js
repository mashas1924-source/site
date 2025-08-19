{\rtf1\ansi\ansicpg1251\cocoartf2820
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx566\tx1133\tx1700\tx2267\tx2834\tx3401\tx3968\tx4535\tx5102\tx5669\tx6236\tx6803\pardirnatural\partightenfactor0

\f0\fs24 \cf0 window.onload = function() \{\
    const siren = document.getElementById('siren');\
    const confettiCanvas = document.getElementById('confetti');\
\
    if (!siren) console.error("\uc0\u1040 \u1091 \u1076 \u1080 \u1086  'siren' \u1085 \u1077  \u1085 \u1072 \u1081 \u1076 \u1077 \u1085 \u1086 !");\
\
    // \uc0\u1060 \u1091 \u1085 \u1082 \u1094 \u1080 \u1103  \u1079 \u1072 \u1087 \u1091 \u1089 \u1082 \u1072  \u1089 \u1080 \u1088 \u1077 \u1085 \u1099 \
    const playAudio = () => \{\
        siren.play().catch(e => console.error("\uc0\u1054 \u1096 \u1080 \u1073 \u1082 \u1072  \u1074 \u1086 \u1089 \u1087 \u1088 \u1086 \u1080 \u1079 \u1074 \u1077 \u1076 \u1077 \u1085 \u1080 \u1103  \u1089 \u1080 \u1088 \u1077 \u1085 \u1099 :", e));\
    \};\
\
    // \uc0\u1050 \u1083 \u1080 \u1082  \u1080  \u1082 \u1072 \u1089 \u1072 \u1085 \u1080 \u1077  \u1076 \u1083 \u1103  \u1079 \u1072 \u1087 \u1091 \u1089 \u1082 \u1072  \u1079 \u1074 \u1091 \u1082 \u1072  (\u1095 \u1090 \u1086 \u1073 \u1099  \u1088 \u1072 \u1073 \u1086 \u1090 \u1072 \u1083 \u1086  \u1080  \u1085 \u1072  \u1090 \u1077 \u1083 \u1077 \u1092 \u1086 \u1085 \u1072 \u1093 )\
    document.body.addEventListener('click', playAudio, \{ once: true \});\
    document.body.addEventListener('touchstart', playAudio, \{ once: true \});\
\
    // \uc0\u1050 \u1086 \u1085 \u1092 \u1077 \u1090 \u1090 \u1080 \
    if (typeof confetti === 'undefined') \{\
        console.error("\uc0\u1041 \u1080 \u1073 \u1083 \u1080 \u1086 \u1090 \u1077 \u1082 \u1072  confetti \u1085 \u1077  \u1079 \u1072 \u1075 \u1088 \u1091 \u1078 \u1077 \u1085 \u1072 !");\
    \} else \{\
        const myConfetti = confetti.create(confettiCanvas, \{ resize: true, useWorker: true \});\
\
        // \uc0\u1055 \u1077 \u1088 \u1074 \u1099 \u1077  \u1082 \u1086 \u1085 \u1092 \u1077 \u1090 \u1090 \u1080 \
        myConfetti(\{\
            particleCount: 100,\
            spread: 70,\
            origin: \{ y: 0.6 \}\
        \});\
\
        // \uc0\u1055 \u1086 \u1089 \u1090 \u1086 \u1103 \u1085 \u1085 \u1099 \u1077  \u1082 \u1086 \u1085 \u1092 \u1077 \u1090 \u1090 \u1080 \
        setInterval(() => \{\
            myConfetti(\{\
                particleCount: 50,\
                spread: 60,\
                origin: \{ y: 0.6 \}\
            \});\
        \}, 1000);\
    \}\
\
    // \uc0\u1051 \u1077 \u1090 \u1072 \u1102 \u1097 \u1080 \u1077  \u1085 \u1072 \u1076 \u1087 \u1080 \u1089 \u1080 \
    function createFloatingText() \{\
        const text = document.createElement('div');\
        text.className = 'floating-text';\
        text.textContent = '\uc0\u1057  \u1044 \u1085 \u1105 \u1084  \u1056 \u1086 \u1078 \u1076 \u1077 \u1085 \u1080 \u1103 !';\
        document.body.appendChild(text);\
\
        const x = Math.random() * window.innerWidth;\
        const y = Math.random() * window.innerHeight;\
        const moveX = (Math.random() - 0.5) * 200;\
        const moveY = (Math.random() - 0.5) * 200;\
\
        text.style.left = `$\{x\}px`;\
        text.style.top = `$\{y\}px`;\
        text.style.setProperty('--x', `$\{moveX\}px`);\
        text.style.setProperty('--y', `$\{moveY\}px`);\
\
        setTimeout(() => text.remove(), 5000);\
    \}\
\
    setInterval(createFloatingText, 500);\
\};}