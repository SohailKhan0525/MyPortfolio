"use client";
import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "@phosphor-icons/react";
import { MotionButton } from "./MotionElements";

/** Adapted from designs.here/contact-form: compose a real email, never fake a send. */
export default function ContactComposer({ email }: { email: string }) {
  const [message,setMessage]=useState("");
  const [opened,setOpened]=useState(false);
  function submit(event:FormEvent<HTMLFormElement>){
    event.preventDefault();
    const form=event.currentTarget;if(!form.reportValidity())return;
    const data=new FormData(form);
    const body=`${message.trim()}\n\nFrom: ${String(data.get('name')).trim()}\nReply to: ${String(data.get('email')).trim()}`;
    window.location.href=`mailto:${email}?subject=${encodeURIComponent(String(data.get('subject')).trim())}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }
  return <form className="studio-contact-form" onSubmit={submit}>
    <div className="composer-band" aria-hidden="true"/>
    <h3>A good idea starts with hello.</h3>
    <p>Write a note, then send it from your email app.</p>
    <div className="composer-fields">
      <label>Your name<input name="name" autoComplete="name" required maxLength={100}/></label>
      <label>Email address<input name="email" autoComplete="email" type="email" required maxLength={200}/></label>
      <label className="composer-wide">Subject<input name="subject" required maxLength={150} placeholder="An internship, a collaboration, an idea…"/></label>
      <label className="composer-wide"><span>Message <small>{message.length} / 1000</small></span><textarea name="message" required minLength={10} maxLength={1000} rows={4} value={message} onChange={e=>setMessage(e.target.value)}/></label>
    </div>
    <div className="composer-foot"><span>Nothing is sent until you send the email.</span><MotionButton type="submit" className="button button-primary">Open email draft <ArrowUpRight size={17}/></MotionButton></div>
    {opened&&<p className="composer-feedback" role="status">Your email app should open with the draft. If it doesn’t, email me using the address above.</p>}
  </form>;
}
