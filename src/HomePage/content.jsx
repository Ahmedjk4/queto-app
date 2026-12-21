import Typewriter from "typewriter-effect";
function Content() {
 return (
   <div
     className="hero min-h-screen relative"
     style={{
       backgroundImage: "url(https://i.ibb.co/JRDWDKD/twitterui-1.png)",
       zIndex: -1,
     }}
   >
     <div className="hero-overlay bg-opacity-60"> </div>
     <div className="hero-content text-center text-neutral-content">
       <div className="max-w-md">
         <h1 className="mb-5 text-5xl font-bold text-black" id="aJbig">
           Queto
         </h1>
         <p className="mb-5 text-black" id="aJmed">
           Want to share words of wisdom and wit? <br />
           With our app, you&apos;ll never run out of it!
         </p>
         <a className="btn btn-blue-200">
           <Typewriter
             options={{
               strings: ["Be A Poet !", "From Your Pocket !", "And Don't Click Me","I may Seem A Button","But Iam Not","Be A Writer!", "Imagine", "Write", "Share", "Be Famous", "Thank Queto", "Nothing Again To Say"],
               delay: "natural",
               autoStart: true,
               loop: true,
             }}
           />
         </a>
       </div>
     </div>
   </div>
 );
}

export default Content;