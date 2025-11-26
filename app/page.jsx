"use client";
import { useState } from "react";
import "./globals.css";

export default function Page() {
  const [form, setForm] = useState({"owner_name": "", "owner_email": "", "dog_name": "", "dog_age": "", "dog_breed": "", "training_goals": "", "behavioral_issues": "", "training_experience": "", "availability": "", "additional_notes": ""});
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };
  
  async function submit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (data.success) {
        setDone(true);
        setForm({"owner_name": "", "owner_email": "", "dog_name": "", "dog_age": "", "dog_breed": "", "training_goals": "", "behavioral_issues": "", "training_experience": "", "availability": "", "additional_notes": ""});
      }
    } catch (err) {
      alert("Submission failed");
    } finally {
      setLoading(false);
    }
  }
  
  return (
    <div>
      <nav className="glass" style={{position:"fixed",top:0,width:"100%",padding:"16px 0",zIndex:50}}>
        <div className="container" style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <h1 className="gradient-text" style={{fontSize:24,fontWeight:700}}>PawAcademy Pro</h1>
          <div style={{display:"flex",gap:24}}>
            <a href="#features" style={{color:"white",textDecoration:"none"}}>Features</a>
            <a href="#testimonials" style={{color:"white",textDecoration:"none"}}>Reviews</a>
            <a href="#contact" style={{color:"white",textDecoration:"none"}}>Contact</a>
          </div>
        </div>
      </nav>

      <main style={{paddingTop:80}}>
        <section style={{textAlign:"center",padding:"120px 24px",minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center"}}>
          <div className="container">
            <h1 style={{fontSize:64,fontWeight:900,marginBottom:24}}>Welcome to PawAcademy Pro</h1>
            <p style={{fontSize:24,opacity:0.9,marginBottom:40}}>Your trusted solution for Create a dog training website offering puppy training, obedience classes, behavioral modification, and private lessons. Feature training philosophy, success stories, class schedules, trainer credentials, and training tips blog. Form should collect dog age/breed, training goals, behavioral issues, training experience, and owner availability.```</p>
            <button className="glass" style={{padding:"16px 48px",fontSize:18,fontWeight:700,border:"none",borderRadius:12,cursor:"pointer",background:"rgba(255,255,255,0.2)"}}>Get Started</button>
          </div>
        </section>

        <section id="features" className="container" style={{padding:"80px 24px"}}>
          <h2 className="gradient-text" style={{fontSize:48,textAlign:"center",marginBottom:48}}>Features</h2>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(300px, 1fr))",gap:32}}>
            <div className="glass" style={{padding:32,textAlign:"center"}}><div style={{fontSize:48}}>✓</div><h3>Feature 1</h3><p>Detailed description of feature 1</p></div>
<div className="glass" style={{padding:32,textAlign:"center"}}><div style={{fontSize:48}}>✓</div><h3>Feature 2</h3><p>Detailed description of feature 2</p></div>
<div className="glass" style={{padding:32,textAlign:"center"}}><div style={{fontSize:48}}>✓</div><h3>Feature 3</h3><p>Detailed description of feature 3</p></div>
<div className="glass" style={{padding:32,textAlign:"center"}}><div style={{fontSize:48}}>✓</div><h3>Feature 4</h3><p>Detailed description of feature 4</p></div>
<div className="glass" style={{padding:32,textAlign:"center"}}><div style={{fontSize:48}}>✓</div><h3>Feature 5</h3><p>Detailed description of feature 5</p></div>
<div className="glass" style={{padding:32,textAlign:"center"}}><div style={{fontSize:48}}>✓</div><h3>Feature 6</h3><p>Detailed description of feature 6</p></div>
<div className="glass" style={{padding:32,textAlign:"center"}}><div style={{fontSize:48}}>✓</div><h3>Feature 7</h3><p>Detailed description of feature 7</p></div>
<div className="glass" style={{padding:32,textAlign:"center"}}><div style={{fontSize:48}}>✓</div><h3>Feature 8</h3><p>Detailed description of feature 8</p></div>
          </div>
        </section>

        <section id="testimonials" className="container" style={{padding:"80px 24px"}}>
          <h2 className="gradient-text" style={{fontSize:48,textAlign:"center",marginBottom:48}}>Reviews</h2>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(300px, 1fr))",gap:32}}>
            <div className="glass" style={{padding:32}}><div>★★★★★</div><p>"Outstanding service!"</p><div><strong>Customer 1</strong> - CEO</div></div>
<div className="glass" style={{padding:32}}><div>★★★★★</div><p>"Outstanding service!"</p><div><strong>Customer 2</strong> - CEO</div></div>
<div className="glass" style={{padding:32}}><div>★★★★★</div><p>"Outstanding service!"</p><div><strong>Customer 3</strong> - CEO</div></div>
<div className="glass" style={{padding:32}}><div>★★★★★</div><p>"Outstanding service!"</p><div><strong>Customer 4</strong> - CEO</div></div>
<div className="glass" style={{padding:32}}><div>★★★★★</div><p>"Outstanding service!"</p><div><strong>Customer 5</strong> - CEO</div></div>
<div className="glass" style={{padding:32}}><div>★★★★★</div><p>"Outstanding service!"</p><div><strong>Customer 6</strong> - CEO</div></div>
          </div>
        </section>

        <section id="contact" className="container" style={{padding:"80px 24px",maxWidth:600}}>
          <h2 className="gradient-text" style={{fontSize:48,textAlign:"center",marginBottom:48}}>Contact</h2>
          <div className="glass" style={{padding:48}}>
            {done ? (
              <div style={{textAlign:"center"}}><h2>✓ Submitted!</h2><button onClick={() => setDone(false)} style={{padding:12,borderRadius:8,border:"none",cursor:"pointer"}}>Submit Another</button></div>
            ) : (
              <form onSubmit={submit} style={{display:"flex",flexDirection:"column",gap:20}}>
                <input type="text" name="owner_name" placeholder="John Doe" required={true} value={form.owner_name} onChange={handleChange} style={{width:"100%",padding:12,borderRadius:8}} />
<input type="email" name="owner_email" placeholder="email@example.com" required={true} value={form.owner_email} onChange={handleChange} style={{width:"100%",padding:12,borderRadius:8}} />
<input type="text" name="dog_name" placeholder="Buddy" required={true} value={form.dog_name} onChange={handleChange} style={{width:"100%",padding:12,borderRadius:8}} />
<input type="number" name="dog_age" placeholder="12" required={true} value={form.dog_age} onChange={handleChange} style={{width:"100%",padding:12,borderRadius:8}} />
<input type="text" name="dog_breed" placeholder="Golden Retriever" required={true} value={form.dog_breed} onChange={handleChange} style={{width:"100%",padding:12,borderRadius:8}} />
<textarea name="training_goals" placeholder="e.g., improve leash walking, basic commands" rows="5" required={true} value={form.training_goals} onChange={handleChange} style={{width:"100%",padding:12,borderRadius:8}} />
<textarea name="behavioral_issues" placeholder="e.g., excessive barking, aggression" rows="5" required={false} value={form.behavioral_issues} onChange={handleChange} style={{width:"100%",padding:12,borderRadius:8}} />
<input type="select" name="training_experience" placeholder="" required={true} value={form.training_experience} onChange={handleChange} style={{width:"100%",padding:12,borderRadius:8}} />
<input type="text" name="availability" placeholder="e.g., weekdays after 5 PM, weekends" required={true} value={form.availability} onChange={handleChange} style={{width:"100%",padding:12,borderRadius:8}} />
<textarea name="additional_notes" placeholder="Any other information you'd like to share" rows="5" required={false} value={form.additional_notes} onChange={handleChange} style={{width:"100%",padding:12,borderRadius:8}} />
                <button type="submit" disabled={loading} style={{padding:16,fontSize:18,fontWeight:700,border:"none",borderRadius:12,cursor:"pointer",background:"rgba(255,255,255,0.3)"}}> {loading ? "Submitting..." : "Submit"}</button>
              </form>
            )}
          </div>
        </section>
      </main>

      <footer style={{borderTop:"1px solid rgba(255,255,255,0.1)",padding:"48px 24px",textAlign:"center"}}>
        <p>2024 PawAcademy Pro - Built with AI</p>
      </footer>
    </div>
  );
}