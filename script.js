{\rtf1\ansi\ansicpg1252\cocoartf2867
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\paperw11900\paperh16840\margl1440\margr1440\vieww33820\viewh21340\viewkind0
\pard\tx720\tx1440\tx2160\tx2880\tx3600\tx4320\tx5040\tx5760\tx6480\tx7200\tx7920\tx8640\pardirnatural\partightenfactor0

\f0\fs24 \cf0 function toggleDarkMode() \{\
  document.body.classList.toggle("dark-mode");\
\}\
\
function validateForm() \{\
  let name = document.getElementById("name").value;\
  let email = document.getElementById("email").value;\
  let message = document.getElementById("message").value;\
\
  if (name === "" || email === "" || message === "") \{\
    alert("Please fill in all fields.");\
    return false;\
  \}\
\
  alert("Message sent successfully!");\
  return true;\
\}}