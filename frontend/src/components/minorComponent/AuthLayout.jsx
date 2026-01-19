import React from "react"
import { AuthLayoutBanner, logoDark } from "../../assets/images"

import { Link } from "react-router-dom"

const AuthLayout = ({children}) => {
    return (
        <section className="flex min-h-screen h-screen w-screen ">
            <div className="hidden lg:flex  bg-cover bg-center relative w-[50%] h-full " style={{ backgroundImage: `url(${AuthLayoutBanner})` }}>

                <div className="flex flex-col w-[511px] m-[20px] p-[20px] pr-[40px] bg-black/20 backdrop-blur-sm justify-between">
                    <span>
                        <Link><img src={logoDark} alt="logo" /></Link>
                    </span>
                    <span className="text-white flex flex-col gap-[67px]">
                        <span className="flex gap-[19px] flex-col">
                            <h1 className="font-semibold font-outfit text-[47px]">System Features</h1>
                            <p>CRM system for query management proposal itinerary, client, marketing and much more.</p>
                        </span>
                        <p>by Travool </p>
                    </span>
                </div>

            </div>


            <div className="flex items-center justify-center flex-1">
                {children}
            </div>

        </section>
    )
}

export default AuthLayout