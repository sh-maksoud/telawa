
import { useState } from "react";
import "./HajjUmrahDetails.css"; 

const HajjUmrahDetails = () => {
  const [activeButton, setActiveButton] = useState("umrah");

  const umrahDetails = (
    <div className="hajj-umrah-card card">
      <h3 className="section-title">مناسك العمرة</h3>
      <p className="hajj-umrah-text">
        تبدأ العمرة بالإحرام حيث يرتدي الرجل الإزار، وترتدي المرأة المخيط من جلباب أو إسدال، ولا يظهر منها إلا الوجه والكفين.
        يتلفظ المعتمر بنية العمرة بقول quot;لبيك عمرةquot;، أو quot;اللهم لبيك عمرة @quot، ثم يردد التلبية: quot;لبيك اللهم لبيك، لبيك لا شريك لك لبيك، إن الحمد والنعمة لك والملك، لا شريك لكquot;.
        عند الوصول إلى الكعبة، يستقبل الحجر الأسود ويقول: quot;بسم الله والله أكبرquot;.
        ثم يقوم بطواف القدوم، يليه ركعتان عند مقام إبراهيم عليه السلام.
        يبدأ المعتمر بعد الطواف بالسعي بين الصفا والمروة 7 مرات.
        بعد السعي، يحلق الرجل أو يقصر، بينما تأخذ المرأة قدرًا بسيطًا من شعرها.
        بعد ذلك يتحلل من الإحرام بارتداء ملابسه العادية، ويمكنه بعد ذلك حلق شعره بالكامل.
      </p>
      <div className="hajj-umrah-images">
        <img src="/images/صفة-العمرة.jpg" className="hajj-umrah-img" alt="العمرة" />
        <img src="/images/ihraam.jpg" className="hajj-umrah-img"  alt="الإحرام" />
      </div>
      <iframe
        className="hajj-umrah-video"
        src="https://www.youtube.com/embed/IUjFKJGa9Jw?si=qNqWTJoOe0TwAwPZ"
        title="مناسك العمرة"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      ></iframe>
    </div>
  );

  const hajjDetails = (
    <div className="hajj-umrah-card card">
      <h3 className="section-title">مناسك الحج</h3>
      <p className="hajj-umrah-text">
        تبدأ مناسك الإحرام بالتطيب والانطلاق بزي الإحرام من المنزل، وحتى وسيلة السفر إلى مكة، حيث يتوجه الحاج أولاً إلى منى.
        في يوم التروية (8 ذو الحجة) يصلي الحاج الصلوات قصراً بلا جمع.
        في يوم عرفة (9 ذو الحجة)، يتوجه الحاج إلى جبل عرفات حتى غروب الشمس، ثم ينتقل إلى المزدلفة للصلاة والمبيت.
        في يوم النحر (10 ذو الحجة)، يرمي جمرة العقبة الكبرى، ثم يذبح الهدي، وإن لم يتمكن يصوم ثلاثة أيام.
        بعد الذبح، يحلق الحاج أو يقصر، ثم يؤدي طواف الإفاضة، ثم يسعى بين الصفا والمروة.
        في أيام التشريق (11، 12، 13 ذو الحجة)، يرمي الجمرات الثلاث، ثم يطوف طواف الوداع استعدادًا للعودة.
      </p>
      <div className="hajj-umrah-images">
        <img src="/images/صفة-الحج.jpg" className="hajj-umrah-img"  alt="الحج"/>
        <img src="/images/hajj.jpeg" className="hajj-umrah-img"  alt="الحج" />
      </div>
      <iframe
        className="hajj-umrah-video"
        src="https://www.youtube.com/embed/x071Eb_d_KU?si=rKSiAiJ7QkHnpUeY"
        title="مناسك الحج"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      ></iframe>
    </div>
  );

  return (
    <div className="hajj-umrah-container container">
      <h2 className="mb-4">مناسك الحج والعمرة</h2>
      <div className="hajj-umrah-buttons">
        <button
          className={`btn ${activeButton === "umrah" ? "btn-selected" : "btn-primary"}`}
          onClick={() => setActiveButton("umrah")}
        >
          العمرة
        </button>
        <button
          className={`btn ${activeButton === "hajj" ? "btn-selected" : "btn-success"}`}
          onClick={() => setActiveButton("hajj")}
        >
          الحج
        </button>
      </div>
      <div className="details mt-4">
        {activeButton === "umrah" ? umrahDetails : hajjDetails}
      </div>
    </div>
  );
};

export default HajjUmrahDetails;