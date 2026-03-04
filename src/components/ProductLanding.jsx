import React, { useRef, useEffect } from "react";

export const ProductLanding = () => {

    const nameRef = useRef(null);
    const emailRef = useRef(null);
    const productRef = useRef(null);

    useEffect(() => {
        nameRef.current.focus();
    }, []);

    const handleCapture = (event) => {
        event.preventDefault();

        const fullName = nameRef.current.value;
        const email = emailRef.current.value;
        const productModel = productRef.current.value;

        alert(` Submitted!
        Name: ${fullName}
        Email: ${email}
        Product Model: ${productModel}
        `);

        nameRef.current.value = "";
        emailRef.current.value = "";
        productRef.current.value = "Standard";


        nameRef.current.focus();

    };

    return (

        <>
            <div className="flex items-center justify-center bg-violet-300">


                <form onSubmit={handleCapture} className='bg-violet-400 rounded-lg flex flex-col gap-4 p-10 m-40  ' >
                    <h2 className='text-center'> Interested? Let Us Know.</h2>
                    <label className='text-mist-950'>Name:</label>
                    <input ref={nameRef} type="text" className='bg-violet-500 border border-purple-800 rounded p-1' placeholder="Enter Your Full Name" />

                    <label className='text-mist-950'>Email:</label>
                    <input ref={emailRef} type="email" className='bg-violet-500 border border-purple-800 rounded p-1' placeholder="Enter Your Email" />

                    <label className='text-mist-950'>Product Model:</label>
                    <select ref={productRef} type="text" className='bg-violet-500 border border-purple-800 rounded '>
                        <option key="Standard">Standard</option>
                        <option key="Pro">Pro</option>
                        <option key="Ultra">Ultra</option>
                    </select>

                    <button className='bg-violet-900 rounded rounded-lg p-1'>Submit</button>
                </form>

            </div>

        </>


    )
}
