import React, {useState} from 'react';
import type {User} from './types';

const INITIAL_DATA:User[]=[
    {name:'Alice', email:'alice@mail.com', age:25},
    {name:'Bob', email:'bob@mail.com', age:30},
    {name:'Charli', email:'charli@mail.com', age:22},
    {name:'Dina', email:'dina@mail.com', age:28},
    {name:'Eugene', email:'eugene@mail.com', age:35},
]

const SearchApp=()=>{
    const[users]=useState<User[]>(INITIAL_DATA);
    const [filteredUsers,setFilteredUsers]=useState<User[]>(INITIAL_DATA);
    const [searchTerm, setSearchTerm]=useState('');

    const handleSearch=(event:React.ChangeEvent<HTMLInputElement>)=>
    {
        const term=event.target.value;
        setSearchTerm(term);
        setFilteredUsers(
            users.filter(u=>u.name.toLowerCase().includes(term.toLowerCase()))
        );
    };

    const handleClear=(event:React.MouseEvent<HTMLButtonElement>)=>{
        setSearchTerm('');
        setFilteredUsers(users);
    };

    return (
        <div style={{padding:'2rem',maxWidth:'600px',margin:'0 auto'}}>
            <h1>Поиск пользователей</h1>
            <div style={{display:'flex',gap:'0.5rem',marginBottom:'1rem'}}>
                <input
                type="text"
                placeholder="Введите имя..."
                value={searchTerm}
                onChange={handleSearch}
                style={{flex:1,padding:'0.5rem'}}
                />
                <button onClick={handleClear} style={{padding:'0.5rem 1 rem'}}>
                    Очистить
                </button>
            </div>
            {filteredUsers.length===0 ?(<p>Ничего не найдено</p>) : (
                <ul style={{listStyle:'none',padding:0}}>
                    {filteredUsers.map((user,index)=>(
                        <li key={index} style={{border:'1px solid #ddd', marginBottom:'0.5rem'}}>
                        <strong>{user.name}</strong>-{user.email}(возраст:{user.age})
                        </li>
                    ))}
                </ul>
              )}
        </div>
    );
};

export default SearchApp;