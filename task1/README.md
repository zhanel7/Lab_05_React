В этой части лабораторной работы созданы компоненты 'UserCard' и 'SkillList' с использованием TypeScript.

User:`name`,`email`,`age`
SkillLevel:`'Beginner'|'Intermediate'|'Expert'` 
Skill:`id`,`name`,`level`
UserCardProps:`user:User`,`isActive?`,`children:React.ReactNode`
SkillListProps:`skills:Skill[]`

Опциональный проп `isActive` с дефолтным значением `true`
`children` типизирован как `React.ReactNode`-принимает любой контент
Для `SkillList` реализована условная стилизация в зависимости от уровня навыка

- React 18
- TypeScript
- Vite