export default function VideoCard({title, src, course}){
  return (
    <div className="card">
      <div className="video"><video src={src} controls width="100%"/></div>
      <div className="video-title">{title}</div>
      {course && <div style={{color:'#666'}}>课程：{course}</div>}
    </div>
  );
}
