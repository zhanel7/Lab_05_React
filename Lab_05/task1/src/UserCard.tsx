import type {User} from './types';
import React from 'react';
interface UserCardProps {
    user:User;
    isActive?: boolean;
    children: React.ReactNode;
}

const UserCard=({
    user,
    isActive=true,
    children}: UserCardProps)=>{
        return ( 
            <div style={{opacity:isActive?1:0.5, border:'1px solid #ccc',padding:'1rem', borderRadius:'8px'}}>
                <h2>{user.name}</h2>
                <p>{user.email} | Возраст: {user.age}</p>
                <div style={{marginTop: '0.5rem',fontStyle:'italic'}}>
                    {children}
                </div>
            </div>
        );
    };

    export default UserCard;