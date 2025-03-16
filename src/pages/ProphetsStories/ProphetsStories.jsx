import  { useState } from "react";
import "./ProphetsStories.css";

const storiesData = [
  {
    id: 1,
    title: "قصة سيدنا محمد ﷺ",
    description: "سيدنا محمد ﷺ هو خاتم الأنبياء والمرسلين، أرسله الله رحمة للعالمين...",
    content:
      "وُلِد النبي محمد ﷺ في مكة عام 570م، وكان يتيم الأب والأم. نشأ تحت رعاية جده عبد المطلب ثم عمه أبي طالب. عمل في التجارة وكان يُلقب بالصادق الأمين...",
  },
  {
    id: 2,
    title: "قصة سيدنا موسى عليه السلام",
    description: "سيدنا موسى عليه السلام من أولي العزم من الرسل، أرسله الله إلى فرعون...",
    content:
      "وُلِد موسى عليه السلام في زمن فرعون الذي كان يقتل أبناء بني إسرائيل. نجّاه الله وجعله يعيش في قصر فرعون ثم كلّفه بالرسالة...",
  },
  {
    id: 3,
    title: "قصة سيدنا يوسف عليه السلام",
    description: "سيدنا يوسف عليه السلام هو نبي من بني إسرائيل، اشتهر بجماله وحكمته...",
    content:
      "كان يوسف عليه السلام ابن يعقوب عليه السلام، وقد ألقاه إخوته في البئر بدافع الغيرة، لكنه نجا وأصبح وزيرًا في مصر...",
  },
];

const ProphetsStories = () => {
  const [selectedStory, setSelectedStory] = useState(null);

  return (
    <div className="stories-container">
      <h1 className="stories-title">📖 قصص الأنبياء</h1>
      <div className="stories-grid">
        {storiesData.map((story) => (
          <div key={story.id} className="story-card" onClick={() => setSelectedStory(story)}>
            <h3 className="story-title">{story.title}</h3>
            <p className="story-description">{story.description}</p>
          </div>
        ))}
      </div>

      {selectedStory && (
        <div className="story-modal">
          <div className="story-content">
            <h2>{selectedStory.title}</h2>
            <p>{selectedStory.content}</p>
            <button className="close-button" onClick={() => setSelectedStory(null)}>
              إغلاق
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProphetsStories;
