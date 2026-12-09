import React from "react";
import Button from "../UI/Button.jsx";

export default function Context(){
    return(
        <section>
            <div className= "h-100 flex justify-between items-center px-[20%]">
                <div>
                    <h1 className="text-xl/9 font-semibold ">We are FNC</h1>
                    <div>
                        Lorem ipsum dolor sit, amet consectetur adipisicing elit.
                        <br /> Commodi enim, excepturi
                        Lorem ipsum dolor sit, amet consectetur adipisicing elit.
                        <br /> Commodi enim, excepturi
                    </div>
                    <div >
                        <div className=" bg-green-400 text-sm rounded-full uppercase px-5 py-3 :hover cursor-pointer">
                            read more
                        </div>

                    </div>
                </div>
                <div>
                    <img src="https://th.bing.com/th/id/OIP.VWlboE-HCkbka9FyQFd2WgHaD4?w=202&h=181&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3" alt = "Context img"/>
                </div>
            </div>
        </section>
    );
}