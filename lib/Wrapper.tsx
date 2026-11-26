'use client'
import React, { ReactNode } from 'react';
import { Provider } from 'react-redux';
import { store } from '../redux/store';



const Wrapper = ({ children }: { children: ReactNode }) => {
    return (
        <Provider store= { store } >
        { children }
        </Provider>
    )
};

export default Wrapper;