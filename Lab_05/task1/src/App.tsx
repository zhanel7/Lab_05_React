import UserCard from "./UserCard";
import SkillList from "./SkillList";
import type { User, Skill } from './types';

const sampleUser:User={
  name:'Иван Иванович',
  email:'ivan@example.com',
  age:28
};

const sampleSkills:Skill[]=[
  {id:1, name:'TypeScript',level:'Intermediate'},
  {id:2, name:'React',level:'Expert'},
  {id:3, name:'CSS',level:'Beginner'},
];

function App() {
  return (
    <div style={{maxWidth:'600px', margin:'0 auto', padding:'2rem'}}>
      <h1>Профиль пользователя</h1>
      <UserCard user={sampleUser}>
        <p>Любит программирование и открытый код.</p>
      </UserCard>
      
      <h2 style={{marginTop:'2rem'}}>Навыки</h2>
      <SkillList skills={sampleSkills}/>
    </div>
  );
}

export default App;