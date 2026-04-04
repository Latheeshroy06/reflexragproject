import {Fragment,useCallback,useContext,useEffect,useRef} from "react"
import {Box as RadixThemesBox,Button as RadixThemesButton,Flex as RadixThemesFlex,Heading as RadixThemesHeading,Link as RadixThemesLink,Separator as RadixThemesSeparator,Text as RadixThemesText} from "@radix-ui/themes"
import {Brain as LucideBrain,Upload as LucideUpload} from "lucide-react"
import {Link as ReactRouterLink} from "react-router"
import {} from "react-dropzone"
import {ReflexEvent,isTrue,refs} from "$/utils/state"
import {EventLoopContext,StateContexts,UploadFilesContext} from "$/utils/context"
import {useDropzone} from "react-dropzone"
import {jsx} from "@emotion/react"




function Comp_852c8a425b14ee2d3974ed6faef9e079 () {
  const ref_upload_files = useRef(null); refs["ref_upload_files"] = ref_upload_files;
const [addEvents, connectErrors] = useContext(EventLoopContext);
const [filesById, setFilesById] = useContext(UploadFilesContext);
const on_drop_137c876ff8f0780b628a6fdeff7a7d82 = useCallback(e => setFilesById(filesById => {
    const updatedFilesById = Object.assign({}, filesById);
    updatedFilesById["upload_files"] = e;
    return updatedFilesById;
  })
    , [addEvents, ReflexEvent, filesById, setFilesById])
const on_drop_rejected_2fcedbdc0771e7617b4270e2d1ac8cc9 = useCallback(((_ev_0) => (addEvents([(ReflexEvent("_call_function", ({ ["function"] : (() => (refs['__toast']?.["error"]("", ({ ["title"] : "Files not Accepted", ["description"] : _ev_0.map(((osizayzf) => (osizayzf?.["file"]?.["path"]+": "+osizayzf?.["errors"].map(((wnkiegyk) => wnkiegyk?.["message"])).join(", ")))).join("\n\n"), ["closeButton"] : true, ["style"] : ({ ["whiteSpace"] : "pre-line" }) })))), ["callback"] : null }), ({  })))], [_ev_0], ({  })))), [addEvents, ReflexEvent])
const { getRootProps: xdvxrcsn, getInputProps: udaxihhe, isDragActive: bacghqta} = useDropzone(({ ["multiple"] : true, ["id"] : "upload_files", ["onDrop"] : on_drop_137c876ff8f0780b628a6fdeff7a7d82, ["onDropRejected"] : on_drop_rejected_2fcedbdc0771e7617b4270e2d1ac8cc9 }));



  return (
    jsx(Fragment,{},jsx(RadixThemesBox,{className:"rx-Upload",css:({ ["border"] : "2px dashed #6C63FF", ["borderRadius"] : "12px", ["padding"] : "3em", ["width"] : "100%", ["maxWidth"] : "600px", ["cursor"] : "pointer", ["textAlign"] : "center" }),id:"upload_files",ref:ref_upload_files,...xdvxrcsn()},jsx("input",{type:"file",...udaxihhe()},),jsx(RadixThemesFlex,{align:"center",className:"rx-Stack",direction:"column",gap:"2"},jsx(LucideUpload,{css:({ ["color"] : "#6C63FF" }),size:40},),jsx(RadixThemesText,{as:"p",css:({ ["fontWeight"] : "bold", ["color"] : "#1a1a2e" })},"Drag and drop files here"),jsx(RadixThemesText,{as:"p",css:({ ["color"] : "gray", ["fontSize"] : "0.9em" })},"Supports PDF, TXT, DOCX"))))
  )
}


function Button_5a77aba0a9ead7701e725bf30d40cf11 () {
  const [filesById, setFilesById] = useContext(UploadFilesContext);
const [addEvents, connectErrors] = useContext(EventLoopContext);

const on_click_63c46baa913db06cc525c3be79dd3246 = useCallback(((_e) => (addEvents([(ReflexEvent("reflex___state____state.state___chat_state____chat_state.handle_upload", ({ ["files"] : filesById?.["upload_files"], ["upload_id"] : "upload_files", ["extra_headers"] : ({  }) }), ({  }), "uploadFiles"))], [_e], ({  })))), [addEvents, ReflexEvent, filesById, setFilesById])

  return (
    jsx(RadixThemesButton,{css:({ ["background"] : "#6C63FF", ["color"] : "white", ["padding"] : "0.8em 2em", ["borderRadius"] : "8px", ["fontSize"] : "1em" }),onClick:on_click_63c46baa913db06cc525c3be79dd3246},"\ud83d\udce5 Process Documents")
  )
}


function Button_f20535aea7000558a4269b35b02edc73 () {
  const [addEvents, connectErrors] = useContext(EventLoopContext);

const on_click_0b79dbda7ecb0e700ac5b5f31eb36e03 = useCallback(((_e) => (addEvents([(ReflexEvent("_call_function", ({ ["function"] : (() => (refs["__clear_selected_files"]("upload_files"))), ["callback"] : null }), ({  })))], [_e], ({  })))), [addEvents, ReflexEvent])

  return (
    jsx(RadixThemesButton,{css:({ ["background"] : "white", ["color"] : "#6C63FF", ["border"] : "2px solid #6C63FF", ["padding"] : "0.8em 2em", ["borderRadius"] : "8px", ["fontSize"] : "1em" }),onClick:on_click_0b79dbda7ecb0e700ac5b5f31eb36e03},"\ud83d\uddd1\ufe0f Clear")
  )
}


function Fragment_fe1b84251550f0409f480b406b6bc155 () {
  const reflex___state____state__state___chat_state____chat_state = useContext(StateContexts.reflex___state____state__state___chat_state____chat_state)



  return (
    jsx(Fragment,{},(reflex___state____state__state___chat_state____chat_state.is_loading_rx_state_?(jsx(Fragment,{},jsx(RadixThemesText,{as:"p",css:({ ["color"] : "#6C63FF" })},"\u2699\ufe0f Processing..."))):(jsx(Fragment,{},))))
  )
}


function Text_0d0377d799611cbcc1ebd1c7c1acd289 () {
  const reflex___state____state__state___chat_state____chat_state = useContext(StateContexts.reflex___state____state__state___chat_state____chat_state)



  return (
    jsx(RadixThemesText,{as:"p",css:({ ["color"] : "green" })},reflex___state____state__state___chat_state____chat_state.upload_status_rx_state_)
  )
}


function Fragment_912f72abc85a5a25216e3ebe92d6904e () {
  const reflex___state____state__state___chat_state____chat_state = useContext(StateContexts.reflex___state____state__state___chat_state____chat_state)



  return (
    jsx(Fragment,{},(!((reflex___state____state__state___chat_state____chat_state.upload_status_rx_state_?.valueOf?.() === ""?.valueOf?.()))?(jsx(Fragment,{},jsx(Text_0d0377d799611cbcc1ebd1c7c1acd289,{},))):(jsx(Fragment,{},))))
  )
}


function Flex_f07d14ad481fe155b16c2581bca79c2d () {
  const [filesById, setFilesById] = useContext(UploadFilesContext);



  return (
    jsx(RadixThemesFlex,{align:"center",className:"rx-Stack",css:({ ["padding"] : "4em", ["width"] : "100%" }),direction:"column",gap:"6"},jsx(RadixThemesHeading,{css:({ ["color"] : "#1a1a2e" }),size:"8"},"\ud83d\udcc1 Upload Documents"),jsx(RadixThemesText,{as:"p",css:({ ["color"] : "gray" })},"Upload your PDF or TXT files to build your knowledge base."),jsx(Comp_852c8a425b14ee2d3974ed6faef9e079,{},),Array.prototype.map.call((filesById["upload_files"] ? filesById["upload_files"].map((f) => f.name) : []) ?? [],((f_rx_state_,index_1f0c44b563160b9f9575745d57345229)=>(jsx(RadixThemesText,{as:"p",css:({ ["color"] : "#6C63FF", ["fontSize"] : "0.9em" }),key:index_1f0c44b563160b9f9575745d57345229},("\ud83d\udcc4 "+f_rx_state_))))),jsx(RadixThemesFlex,{align:"start",className:"rx-Stack",direction:"row",gap:"3"},jsx(Button_5a77aba0a9ead7701e725bf30d40cf11,{},),jsx(Button_f20535aea7000558a4269b35b02edc73,{},)),jsx(Fragment_fe1b84251550f0409f480b406b6bc155,{},),jsx(Fragment_912f72abc85a5a25216e3ebe92d6904e,{},))
  )
}


export default function Component() {





  return (
    jsx(Fragment,{},jsx(RadixThemesFlex,{align:"start",className:"rx-Stack",css:({ ["width"] : "100%", ["minHeight"] : "100vh", ["background"] : "#f8f9ff" }),direction:"column",gap:"0"},jsx(RadixThemesFlex,{align:"start",className:"rx-Stack",css:({ ["width"] : "100%", ["padding"] : "1em 2em", ["background"] : "white", ["borderBottom"] : "1px solid #eee", ["position"] : "sticky", ["top"] : "0", ["zIndex"] : "100" }),direction:"row",gap:"3"},jsx(RadixThemesFlex,{align:"center",className:"rx-Stack",direction:"row",gap:"2"},jsx(LucideBrain,{css:({ ["color"] : "#6C63FF" }),size:28},),jsx(RadixThemesText,{as:"p",css:({ ["fontSize"] : "1.4em", ["fontWeight"] : "bold", ["color"] : "#6C63FF" })},"RAG Copilot")),jsx(RadixThemesFlex,{css:({ ["flex"] : 1, ["justifySelf"] : "stretch", ["alignSelf"] : "stretch" })},),jsx(RadixThemesFlex,{align:"start",className:"rx-Stack",direction:"row",gap:"6"},jsx(RadixThemesLink,{asChild:true,css:({ ["color"] : "gray", ["&:hover"] : ({ ["color"] : "var(--accent-8)" }) })},jsx(ReactRouterLink,{to:"/"},"Home")),jsx(RadixThemesLink,{asChild:true,css:({ ["color"] : "gray", ["&:hover"] : ({ ["color"] : "var(--accent-8)" }) })},jsx(ReactRouterLink,{to:"/upload"},"Upload")),jsx(RadixThemesLink,{asChild:true,css:({ ["color"] : "gray", ["&:hover"] : ({ ["color"] : "var(--accent-8)" }) })},jsx(ReactRouterLink,{to:"/chat"},"Chat")),jsx(RadixThemesLink,{asChild:true,css:({ ["color"] : "gray", ["&:hover"] : ({ ["color"] : "var(--accent-8)" }) })},jsx(ReactRouterLink,{to:"/history"},"History")),jsx(RadixThemesLink,{asChild:true,css:({ ["color"] : "gray", ["&:hover"] : ({ ["color"] : "var(--accent-8)" }) })},jsx(ReactRouterLink,{to:"/about"},"About")))),jsx(Flex_f07d14ad481fe155b16c2581bca79c2d,{},),jsx(RadixThemesBox,{css:({ ["width"] : "100%", ["padding"] : "3em 4em", ["background"] : "#1a1a2e" })},jsx(RadixThemesFlex,{align:"start",className:"rx-Stack",css:({ ["width"] : "100%" }),direction:"column",gap:"6"},jsx(RadixThemesFlex,{align:"start",className:"rx-Stack",css:({ ["width"] : "100%", ["alignItems"] : "start" }),direction:"row",gap:"3"},jsx(RadixThemesFlex,{align:"start",className:"rx-Stack",css:({ ["alignItems"] : "start" }),direction:"column",gap:"2"},jsx(RadixThemesText,{as:"p",css:({ ["fontWeight"] : "bold", ["fontSize"] : "1.2em", ["color"] : "white" })},"\ud83e\udd16 RAG Copilot"),jsx(RadixThemesText,{as:"p",css:({ ["color"] : "gray", ["fontSize"] : "0.9em" })},"AI-powered document search and knowledge retrieval chatbot.")),jsx(RadixThemesFlex,{css:({ ["flex"] : 1, ["justifySelf"] : "stretch", ["alignSelf"] : "stretch" })},),jsx(RadixThemesFlex,{align:"start",className:"rx-Stack",css:({ ["alignItems"] : "start" }),direction:"column",gap:"2"},jsx(RadixThemesText,{as:"p",css:({ ["fontWeight"] : "bold", ["color"] : "white" })},"Quick Links"),jsx(RadixThemesLink,{asChild:true,css:({ ["color"] : "gray", ["&:hover"] : ({ ["color"] : "var(--accent-8)" }) })},jsx(ReactRouterLink,{to:"/"},"Home")),jsx(RadixThemesLink,{asChild:true,css:({ ["color"] : "gray", ["&:hover"] : ({ ["color"] : "var(--accent-8)" }) })},jsx(ReactRouterLink,{to:"/upload"},"Upload")),jsx(RadixThemesLink,{asChild:true,css:({ ["color"] : "gray", ["&:hover"] : ({ ["color"] : "var(--accent-8)" }) })},jsx(ReactRouterLink,{to:"/chat"},"Chat")),jsx(RadixThemesLink,{asChild:true,css:({ ["color"] : "gray", ["&:hover"] : ({ ["color"] : "var(--accent-8)" }) })},jsx(ReactRouterLink,{to:"/history"},"History"))),jsx(RadixThemesFlex,{css:({ ["flex"] : 1, ["justifySelf"] : "stretch", ["alignSelf"] : "stretch" })},),jsx(RadixThemesFlex,{align:"start",className:"rx-Stack",css:({ ["alignItems"] : "start" }),direction:"column",gap:"2"},jsx(RadixThemesText,{as:"p",css:({ ["fontWeight"] : "bold", ["color"] : "white" })},"Contact"),jsx(RadixThemesText,{as:"p",css:({ ["color"] : "gray" })},"\ud83d\udce7 latheeshroy1@gmail.com"),jsx(RadixThemesText,{as:"p",css:({ ["color"] : "gray" })},"\ud83d\udc19 "))),jsx(RadixThemesSeparator,{css:({ ["borderColor"] : "gray" }),size:"4"},),jsx(RadixThemesText,{as:"p",css:({ ["color"] : "gray", ["fontSize"] : "0.85em", ["textAlign"] : "center" })},"\u00a9 2026 RAG Copilot. All rights reserved.")))),jsx("title",{},"ReflexRag | Upload"),jsx("meta",{content:"favicon.ico",property:"og:image"},))
  )
}