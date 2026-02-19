import type {Skill} from './types';
interface SkillListProps{
    skills: Skill[];
}
const getLevelStyle=(level:Skill['level']):React.CSSProperties=>
{
    switch(level) {
        case 'Beginner':
            return {color: 'green', fontWeight:'bold'};
            case 'Intermediate':
              return {color: 'orange', fontWeight:'bold'};
                case 'Expert':
                return {color:'red', fontWeight: 'bold'};
        default:
            return{};
        }
    };

    const SkillList=({skills}: SkillListProps)=>{
        return (
            <ul>
                {skills.map((skill)=>(
                    <li key={skill.id}>
                        {skill.name}-<span style={getLevelStyle(skill.level)}>{skill.level}</span>
                    </li>
                ))}
            </ul>
        );
    };

    export default SkillList;