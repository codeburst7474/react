 import React from "react";
 import { createRoot } from "react-dom/client";

 function Hello(){
    return(
        <div>
            <h1>
                hello world
            </h1>
        </div>
    );
 }

 const root=createRoot(document.getElementById("root"));
root.render(
    <Hello/>

)