import { useState } from "react"

export const RegisterViewModelUse = () => {
    //camanda de servicos
    const [userDate,setUserDate] = useState({
        name: 'Gabriel',
        email: 'gabriel@gmail.com',
        password: '123456',
    })
    return{
        userDate,
        setUserDate
    }
}