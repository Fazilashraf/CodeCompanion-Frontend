import React, { createContext, useEffect, useState } from 'react'

//Create Context
export const AuthContextResponse = createContext()

function AuthContext({ children }) {

    //Create State
    const [isAuthorized, setIsAuthorized] = useState(false)

    useEffect(()=>{
        if(sessionStorage.getItem("token")){
            setIsAuthorized(true)
        }
        else{
            setIsAuthorized(false)
        }
    },[])
    return (
        <div>
            <AuthContextResponse.Provider value={{ isAuthorized, setIsAuthorized }}>
                {children}
            </AuthContextResponse.Provider>
        </div>
    )
}

export default AuthContext