import React, { createContext, useCallback, useContext, useEffect, useReducer, useState } from 'react';
import { supabase } from '../config/supabase';



const Auth = createContext()

const initialState = { isAuth: false, user: {} }

const reducer = (state, { type, payload }) => {
    switch (type) {
        case "SET_LOGGED_IN": return { isAuth: true, user: payload.user }
        case "SET_PROFILE": return { ...state, user: payload.user }
        case "SET_LOGGED_OUT": return initialState
        default:
            return state
    }
}

const AuthContext = ({ children }) => {

    const [state, dispatch] = useReducer(reducer, initialState)

    const [isAppLoading, setIsAppLoading] = useState(true)

    const getUser = useCallback(async () => {
        const { data: { user }, error } = await supabase.auth.getUser()
        if (user) {
            fetchData(user)
        }
        if (error || !user) {
            console.log('error well getting data login', error)
            setIsAppLoading(false)

        }

    }, [])
    const fetchData = async (user) => {
        if (user) {
            const { data, error } = await supabase
                .from('users')
                .select()
                .eq('id', user.id).single()
            if (data) {
                dispatch({ type: "SET_LOGGED_IN", payload: { user: data } })
                setIsAppLoading(false)
            
            }else{
                console.log('error', error)
                setIsAppLoading(false)
            }
        }

    }
    useEffect(() => { getUser() }, [getUser])
    const handleLogOut = async () => {
        let { error } = await supabase.auth.signOut()
        if(error){
            window.toastify("Something went wrong while loggout","error")
        }else{
            dispatch({type:"SET_LOGGED_OUT"})
        }

    }



    return (
        <Auth.Provider value={{ ...state, dispatch, isAppLoading, fetchData, handleLogOut }}>
            {children}
        </Auth.Provider>
    )
}

export const useAuthContext = () => useContext(Auth)

export default AuthContext