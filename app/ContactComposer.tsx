"use client";
import { useId, useState, type FormEvent } from "react";
import { ArrowUpRight } from "@phosphor-icons/react";
import { MotionButton } from "./MotionElements";

type FieldName = "name" | "email" | "subject" | "message";
/** Email drafts only. Inline states adapted from designs.here/field-states. */
export default function ContactComposer({ email }: { email: string }) {
  const uid=useId();
  const [message,setMessage]=useState("");
  const [opened,setOpened]=useState(false);
  const [errors,setErrors]=useState<Partial<Record<FieldName,string>>>({});
  function check(field:HTMLInputElement|HTMLTextAreaElement) {
    if(!field.value.trim()) return "Please complete this field.";
    if(field.validity.typeMismatch) return "Enter a valid email address, like name@example.com.";
    if(field.name==='message' && field.value.trim().length<10) return "Please write at least 10 characters.";
    return "";
  }
  function blur(field:HTMLInputElement|HTMLTextAreaElement){setErrors(current=>({...current,[field.name]:check(field)}));}
  function submit(event:FormEvent<HTMLFormElement>){
    event.preventDefault();
    const form=event.currentTarget;
    const fields=Array.from(form.querySelectorAll<HTMLInputElement|HTMLTextAreaElement>('input,textarea'));
    const next:Partial<Record<FieldName,string>>={};
    fields.forEach(field=>{next[field.name as FieldName]=check(field);});setErrors(next);
    const invalid=fields.find(field=>next[field.name as FieldName]);if(invalid){invalid.focus();return;}
    const data=new FormData(form);
    const body=`${message.trim()}\n\nFrom: ${String(data.get('name')).trim()}\nReply to: ${String(data.get('email')).trim()}`;
    window.location.href=`mailto:${email}?subject=${encodeURIComponent(String(data.get('subject')).trim())}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }
  const stateProps=(name:FieldName)=>({
    'aria-invalid':!!errors[name], 'aria-describedby':`${uid}-${name}-help`,
    onBlur:(event:React.FocusEvent<HTMLInputElement|HTMLTextAreaElement>)=>blur(event.currentTarget),
    onInput:(event:React.FormEvent<HTMLInputElement|HTMLTextAreaElement>)=>{if(errors[name])blur(event.currentTarget);},
  });
  const helper=(name:FieldName,text='')=><small className="composer-field-note" id={`${uid}-${name}-help`} aria-live="polite">{errors[name] ? `! ${errors[name]}` : text || '\u00a0'}</small>;
  return <form className="studio-contact-form" onSubmit={submit} noValidate>
    <div className="composer-band" aria-hidden="true"/>
    <h3>A good idea starts with hello.</h3>
    <p>Write a note, then send it from your email app.</p>
    <div className="composer-fields">
      <label>Your name<input name="name" autoComplete="name" required maxLength={100} {...stateProps('name')}/>{helper('name')}</label>
      <label>Email address<input name="email" autoComplete="email" type="email" required maxLength={200} {...stateProps('email')}/>{helper('email','Used only in your email draft.')}</label>
      <label className="composer-wide">Subject<input name="subject" required maxLength={150} placeholder="An internship, a collaboration, an idea…" {...stateProps('subject')}/>{helper('subject')}</label>
      <label className="composer-wide"><span>Message <small aria-hidden="true">{message.length} / 1000</small></span><textarea aria-label="Message" name="message" required minLength={10} maxLength={1000} rows={4} value={message} onChange={e=>setMessage(e.target.value)} {...stateProps('message')}/>{helper('message','10–1000 characters.')}</label>
    </div>
    <div className="composer-foot"><span>Nothing is sent until you send the email.</span><MotionButton type="submit" className="button button-primary">Open email draft <ArrowUpRight size={17}/></MotionButton></div>
    {opened&&<p className="composer-feedback" role="status">Your email app should open with the draft. If it doesn’t, email me using the address above.</p>}
  </form>;
}
