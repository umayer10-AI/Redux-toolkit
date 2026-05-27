"use client"
import { increment, plus } from '@/lib/slice';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';

const Count = () => {

    const cnt = useSelector(v => v.counter.value)
    const d = useDispatch()

    return (
        <div>
            <h2>Count: {cnt}</h2>
            <button onClick={() => d(increment())} className='py-1 px-3 bg-amber-500 text-black rounded-2xl font-bold'>Click</button>
            <button onClick={() => d(plus(10))} className='py-1 px-3 bg-red-500 text-bwhitelack rounded-2xl font-bold'>Click</button>
        </div>
    );
};

export default Count;