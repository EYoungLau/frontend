export default function FacultyCard() {
  // teacher list - modify or extend this array to add/remove teachers
  const teachers = [
    { id: 'arnold', name: 'Mr. Arnold', title: '牛津數學／法律畢業', bio: '專長數學與邏輯思維訓練，擅長將抽象概念具象化。' },
    { id: 'carol', name: 'Ms. Carol', title: 'UCLA畢業', bio: '注重聽說訓練與語感建立，擁有豐富的國際教學經驗。' },
    { id: 'frank', name: 'Mr. Frank', title: '十年資深留學諮詢顧問', bio: '專長升學諮詢與申請策略，協助多名學生成功進入名校。' },
    { id: 'cheng', name: 'Ms. Cheng', title: '教育心理學專家', bio: '專注學習動機與行為管理，提供個別化輔導計畫。' },
  ];

  // scroll helper: smooth scroll to a teacher detail section
  function scrollToTeacher(id) {
    const el = document.getElementById(`teacher-${id}`);
    if (el && typeof el.scrollIntoView === 'function') {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  return (
    <div className="card faculty-card" id="faculty-top">
      <h3>師資力量</h3>

      {/* Teacher name cards - only display the name */}
      <div className="teacher-grid" style={{display:'flex',flexWrap:'wrap',gap:'12px'}}>
        {teachers.map(t => (
          <button
            key={t.id}
            className="teacher-card"
            style={{padding:'10px 14px',borderRadius:8,border:'1px solid #ddd',background:'#fff',cursor:'pointer'}}
            onClick={() => scrollToTeacher(t.id)}
            aria-controls={`teacher-${t.id}`}
          >
            {t.name}
          </button>
        ))}
      </div>

      <p style={{marginTop:16}}>每位導師均具備豐富的教學經驗與專業知識，點擊姓名可在本頁查看該教師詳細介紹。</p>

      {/* Detailed sections for each teacher - placed below */}
      <div className="teacher-details" style={{marginTop:20,display:'grid',gap:18}}>
        {teachers.map(t => (
          <section key={t.id} id={`teacher-${t.id}`} className="teacher-detail" style={{padding:16,border:'1px solid #eee',borderRadius:8,background:'#fbfbfb'}}>
            <h4 style={{margin:'0 0 8px'}}>{t.name}</h4>
            <p style={{margin:'0 0 8px',fontWeight:600}}>{t.title}</p>
            <p style={{margin:0}}>{t.bio}</p>
            {/* 回到名師列表按鈕已移除 */}
          </section>
        ))}
      </div>
    </div>
  )
}
