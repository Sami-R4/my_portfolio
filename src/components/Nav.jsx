'use client';
import React from 'react';

export default function Nav(){
    return (
        <div className='flex flex-col space-y-6 mr-auto ml-15 mt-25'>
            <h1 className="text-6xl text-primary-clr font-bold">Samuel Richmond</h1>
            <h3 className='font-semibold text-primary-clr text-3xl'>Full Stack Engineer</h3>

{/* Auto typing effect "i build web app.......[auto typing effect]" */}

             {/* Navlinks */}
             <ul className='text-secondary-clr text-lg font-mono tracking-[1.5px] nav-ul space-y-4 pt-30 pb-15 font-semibold'>
                <li className='uppercase'><a href="#about">about</a></li>
                <li className='uppercase'><a href="#about">skills</a></li>
                <li className='uppercase'><a href="#about">projects</a></li>
                <li className='uppercase'><a href="#about">contact</a></li>
             </ul>

             {/* Social Media Links */}
             <div className='flex gap-6'>
                <span className='cursor-pointer'><img src="./github.png" alt="Github" className='w-15' title='My Github'/></span>
                <span className='cursor-pointer'><img src="./linkedin.png" alt="LinkedIn" className='w-18' title='My LinkedIn'/></span>
                <span className='cursor-pointer'><img src="./ig.png" alt="Instagram" className='w-15' title='My Instagram'/></span>
                <span className='cursor-pointer'><img src="./x.png" alt="Twitter-X" className='w-15' title='My Twitter'/></span>
             </div>

        </div>
    );
}