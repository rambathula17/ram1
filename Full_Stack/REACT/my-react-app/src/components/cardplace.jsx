import { Card } from "./card";
export function Cardplace(){
      const students = [
    { id: 1, name: "Abhiram", course: "ReactJS" },
    { id: 2, name: "Sai", course: "Java" }
  ];

  return (
    <div className="cardplace">

      {
        students.map((s) => (
          <Card
            key={s.id}
            name={s.name}
            course={s.course}
          />
        ))
      }

    </div>
  );
}