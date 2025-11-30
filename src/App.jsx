import { Routes, Route, Navigate } from 'react-router-dom';
import './styles/theme.css';
import './styles/apple.css';
import NavBar from './components/NavBar';
import Hero from './components/Hero';
import Section from './components/Section';
import Card from './components/Card';
import VideoCard from './components/VideoCard';
import Login from './Login';
import { fetchCourses, fetchVideos, fetchEnrollments, checkin, askQuestion } from './api';
import { useEffect, useState } from 'react';
import Footer from './components/Footer'
import About from './pages/About';
import Courses from './pages/Courses';
import Faculty from './pages/Faculty';
import QA from './pages/QA';

function Protected({ token, children }) {
  if (!token) return <Navigate to="/login" replace />;
  return children;
}

function Dashboard({ enrollments, videos, courses, onCheckin, question, setQuestion, onAsk }){
  return (
    <>
      <Section id="enrollments" title="我的课时与打卡">
        <div className="grid">
          {enrollments.results.map(e=> (
            <div className="col-6" key={e.id}>
              <Card title={`${e.course?.name}（${e.course?.subject}）`}>
                <p>已上 {e.attended_sessions} / 总 {e.total_sessions}，剩余 {e.remaining_sessions}</p>
                <button className="btn" onClick={()=>onCheckin(e.id)}>立即打卡</button>
              </Card>
            </div>
          ))}
          {enrollments.results.length===0 && <p style={{color:'#666'}}>你还没有报名课程。</p>}
        </div>
      </Section>

      <Section id="videos" title="课程视频（基于报名权限）">
        <div className="grid">
          {videos.results.map(v=> (
            <div className="col-6" key={v.id}>
              <VideoCard title={v.title} src={v.file} course={v.course?.name}/>
            </div>
          ))}
          {videos.results.length===0 && <p style={{color:'#666'}}>当前没有可观看视频。</p>}
        </div>
      </Section>

      <Section id="qa" title="提问与互动">
        <div className="grid">
          <div className="col-12">
            <Card title="向教师提问">
              <div className="field"><label>选择课程</label>
                <select className="select" value={question.courseId} onChange={e=>setQuestion({...question,courseId:e.target.value})}>
                  <option value="">选择课程</option>
                  {courses.results.map(c=> <option key={c.id} value={c.id}>{c.name}（{c.subject}）</option>)}
                </select>
              </div>
              <div className="field"><label>标题</label>
                <input className="input" value={question.title} onChange={e=>setQuestion({...question,title:e.target.value})}/>
              </div>
              <div className="field"><label>内容</label>
                <textarea className="textarea" rows="5" value={question.content} onChange={e=>setQuestion({...question,content:e.target.value})}/>
              </div>
              <button className="btn" onClick={onAsk}>提交问题</button>
            </Card>
          </div>
        </div>
      </Section>
    </>
  );
}

export default function App(){
  const [token, setToken] = useState('');
  const [courses, setCourses] = useState({results:[]});
  const [videos, setVideos] = useState({results:[]});
  const [enrollments, setEnrollments] = useState({results:[]});
  const [question, setQuestion] = useState({courseId:'', title:'', content:''});

  useEffect(()=>{
    if(!token) return;
    (async()=>{
      setCourses(await fetchCourses(token));
      setVideos(await fetchVideos(token));
      setEnrollments(await fetchEnrollments(token));
    })();
  },[token]);

  async function onCheckin(id){
    const res = await checkin(token, id);
    alert(`打卡成功：已上 ${res.attended_sessions}/${res.total_sessions}，剩余 ${res.remaining_sessions}`);
    setEnrollments(await fetchEnrollments(token));
  }

  async function onAsk(){
    if(!question.courseId || !question.title || !question.content) return alert('请填写完整');
    try{
      await askQuestion(token, Number(question.courseId), question.title, question.content);
      alert('提问成功'); setQuestion({courseId:'', title:'', content:''});
    }catch(e){ alert('提问失败：' + e.message); }
  }

  return (
    <>
      <NavBar token={token} setToken={setToken}/>
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/about" element={<About/>} />
        <Route path="/courses" element={<Courses/>} />
        <Route path="/faculty" element={<Faculty/>} />
        <Route path="/qa" element={<QA/>} />
        <Route path="/login" element={<Login setToken={setToken} />} />
        <Route path="/dashboard" element={
          <Protected token={token}>
            <Dashboard
              enrollments={enrollments}
              videos={videos}
              courses={courses}
              onCheckin={onCheckin}
              question={question}
              setQuestion={setQuestion}
              onAsk={onAsk}
            />
          </Protected>
        }/>
      </Routes>
      <Footer/>
    </>
  );
}
