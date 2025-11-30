const API = import.meta.env.VITE_API_BASE;

async function jsonFetch(url, options={}){
  const res = await fetch(url, options);
  const data = await res.json().catch(()=> ({}));
  if(!res.ok) throw new Error(data.detail || '请求失败');
  return data;
}

export async function login(username, password){
  return jsonFetch(`${API}/auth/login/`, {
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify({username, password})
  });
}

export function authHeaders(token){ return { Authorization:`Bearer ${token}` }; }

export async function fetchMe(token){ return jsonFetch(`${API}/me/`, { headers:authHeaders(token) }); }
export async function fetchCourses(token){ return jsonFetch(`${API}/courses/`, { headers:authHeaders(token) }); }
export async function fetchVideos(token){ return jsonFetch(`${API}/videos/`, { headers:authHeaders(token) }); }
export async function fetchEnrollments(token){ return jsonFetch(`${API}/enrollments/`, { headers:authHeaders(token) }); }
export async function checkin(token, enrollmentId){
  return jsonFetch(`${API}/enrollments/${enrollmentId}/checkin/`, { method:'POST', headers:authHeaders(token) });
}
export async function askQuestion(token, courseId, title, content){
  return jsonFetch(`${API}/questions/`, {
    method:'POST',
    headers:{'Content-Type':'application/json', ...authHeaders(token)},
    body:JSON.stringify({course_id:courseId, title, content})
  });
}
