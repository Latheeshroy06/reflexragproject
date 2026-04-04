import {Fragment,useCallback,useContext,useEffect} from "react"
import {Box as RadixThemesBox,Button as RadixThemesButton,Flex as RadixThemesFlex,Heading as RadixThemesHeading,Link as RadixThemesLink,Separator as RadixThemesSeparator,Text as RadixThemesText,TextField as RadixThemesTextField} from "@radix-ui/themes"
import {Brain as LucideBrain} from "lucide-react"
import {Link as ReactRouterLink} from "react-router"
import {EventLoopContext,StateContexts} from "$/utils/context"
import DebounceInput from "react-debounce-input"
import {ReflexEvent,isNotNullOrUndefined} from "$/utils/state"
import {jsx} from "@emotion/react"




function Flex_d9a9ef18f39c14f68e8527ae1657a33f () {
  const reflex___state____state__state___chat_state____chat_state = useContext(StateContexts.reflex___state____state__state___chat_state____chat_state)



  return (
    jsx(RadixThemesFlex,{align:"start",className:"rx-Stack",css:({ ["width"] : "100%", ["height"] : "400px", ["overflowY"] : "auto", ["padding"] : "1em", ["background"] : "white", ["borderRadius"] : "12px", ["border"] : "1px solid #eee" }),direction:"column",gap:"3"},Array.prototype.map.call(reflex___state____state__state___chat_state____chat_state.history_rx_state_ ?? [],((item_rx_state_,index_4ba18790d3eeb2462530565013f8fbb7)=>(jsx(RadixThemesFlex,{align:"start",className:"rx-Stack",css:({ ["width"] : "100%" }),direction:"column",key:index_4ba18790d3eeb2462530565013f8fbb7,gap:"2"},jsx(RadixThemesBox,{css:({ ["background"] : "#6C63FF", ["padding"] : "1em", ["borderRadius"] : "12px 12px 0px 12px", ["maxWidth"] : "70%", ["alignSelf"] : "flex-end" })},jsx(RadixThemesText,{as:"p",css:({ ["color"] : "white", ["fontSize"] : "0.95em" })},item_rx_state_?.at?.(0))),jsx(RadixThemesBox,{css:({ ["background"] : "white", ["padding"] : "1em", ["borderRadius"] : "12px 12px 12px 0px", ["maxWidth"] : "70%", ["alignSelf"] : "flex-start", ["border"] : "1px solid #eee" })},jsx(RadixThemesText,{as:"p",css:({ ["color"] : "#1a1a2e", ["fontSize"] : "0.95em" })},item_rx_state_?.at?.(1))))))))
  )
}


function Debounceinput_55651847751f873c223b30a87f6e0e48 () {
  const reflex___state____state__state___chat_state____chat_state = useContext(StateContexts.reflex___state____state__state___chat_state____chat_state)
const [addEvents, connectErrors] = useContext(EventLoopContext);

const on_change_11bf1cd93b4ea73eee591e694dbb0fec = useCallback(((_e) => (addEvents([(ReflexEvent("reflex___state____state.state___chat_state____chat_state.set_question", ({ ["value"] : _e?.["target"]?.["value"] }), ({  })))], [_e], ({  })))), [addEvents, ReflexEvent])

  return (
    jsx(DebounceInput,{css:({ ["width"] : "100%", ["padding"] : "0.8em", ["borderRadius"] : "8px", ["border"] : "1px solid #6C63FF", ["fontSize"] : "1em" }),debounceTimeout:300,element:RadixThemesTextField.Root,onChange:on_change_11bf1cd93b4ea73eee591e694dbb0fec,placeholder:"Ask a question about your documents...",value:(isNotNullOrUndefined(reflex___state____state__state___chat_state____chat_state.question_rx_state_) ? reflex___state____state__state___chat_state____chat_state.question_rx_state_ : "")},)
  )
}


function Button_0865cfffe9085a1e9143766ce24a64a8 () {
  const [addEvents, connectErrors] = useContext(EventLoopContext);

const on_click_9f32bdfd2b131a1aa74d39ecf754bc73 = useCallback(((_e) => (addEvents([(ReflexEvent("reflex___state____state.state___chat_state____chat_state.ask", ({  }), ({  })))], [_e], ({  })))), [addEvents, ReflexEvent])

  return (
    jsx(RadixThemesButton,{css:({ ["background"] : "#6C63FF", ["color"] : "white", ["padding"] : "0.8em 1.5em", ["borderRadius"] : "8px" }),onClick:on_click_9f32bdfd2b131a1aa74d39ecf754bc73},"Send \ud83d\ude80")
  )
}


export default function Component() {





  return (
    jsx(Fragment,{},jsx(RadixThemesFlex,{align:"start",className:"rx-Stack",css:({ ["width"] : "100%", ["minHeight"] : "100vh", ["background"] : "#f8f9ff" }),direction:"column",gap:"0"},jsx(RadixThemesFlex,{align:"start",className:"rx-Stack",css:({ ["width"] : "100%", ["padding"] : "1em 2em", ["background"] : "white", ["borderBottom"] : "1px solid #eee", ["position"] : "sticky", ["top"] : "0", ["zIndex"] : "100" }),direction:"row",gap:"3"},jsx(RadixThemesFlex,{align:"center",className:"rx-Stack",direction:"row",gap:"2"},jsx(LucideBrain,{css:({ ["color"] : "#6C63FF" }),size:28},),jsx(RadixThemesText,{as:"p",css:({ ["fontSize"] : "1.4em", ["fontWeight"] : "bold", ["color"] : "#6C63FF" })},"RAG Copilot")),jsx(RadixThemesFlex,{css:({ ["flex"] : 1, ["justifySelf"] : "stretch", ["alignSelf"] : "stretch" })},),jsx(RadixThemesFlex,{align:"start",className:"rx-Stack",direction:"row",gap:"6"},jsx(RadixThemesLink,{asChild:true,css:({ ["color"] : "gray", ["&:hover"] : ({ ["color"] : "var(--accent-8)" }) })},jsx(ReactRouterLink,{to:"/"},"Home")),jsx(RadixThemesLink,{asChild:true,css:({ ["color"] : "gray", ["&:hover"] : ({ ["color"] : "var(--accent-8)" }) })},jsx(ReactRouterLink,{to:"/upload"},"Upload")),jsx(RadixThemesLink,{asChild:true,css:({ ["color"] : "gray", ["&:hover"] : ({ ["color"] : "var(--accent-8)" }) })},jsx(ReactRouterLink,{to:"/chat"},"Chat")),jsx(RadixThemesLink,{asChild:true,css:({ ["color"] : "gray", ["&:hover"] : ({ ["color"] : "var(--accent-8)" }) })},jsx(ReactRouterLink,{to:"/history"},"History")),jsx(RadixThemesLink,{asChild:true,css:({ ["color"] : "gray", ["&:hover"] : ({ ["color"] : "var(--accent-8)" }) })},jsx(ReactRouterLink,{to:"/about"},"About")))),jsx(RadixThemesFlex,{align:"start",className:"rx-Stack",css:({ ["width"] : "100%" }),direction:"row",justify:"center",gap:"3"},jsx(RadixThemesFlex,{align:"start",className:"rx-Stack",css:({ ["width"] : "100%", ["maxWidth"] : "800px", ["padding"] : "2em" }),direction:"column",gap:"4"},jsx(RadixThemesHeading,{css:({ ["color"] : "#1a1a2e" }),size:"7"},"\ud83d\udcac Chat with your Documents"),jsx(Flex_d9a9ef18f39c14f68e8527ae1657a33f,{},),jsx(RadixThemesFlex,{align:"start",className:"rx-Stack",css:({ ["width"] : "100%" }),direction:"row",gap:"3"},jsx(Debounceinput_55651847751f873c223b30a87f6e0e48,{},),jsx(Button_0865cfffe9085a1e9143766ce24a64a8,{},)))),jsx(RadixThemesBox,{css:({ ["width"] : "100%", ["padding"] : "3em 4em", ["background"] : "#1a1a2e" })},jsx(RadixThemesFlex,{align:"start",className:"rx-Stack",css:({ ["width"] : "100%" }),direction:"column",gap:"6"},jsx(RadixThemesFlex,{align:"start",className:"rx-Stack",css:({ ["width"] : "100%", ["alignItems"] : "start" }),direction:"row",gap:"3"},jsx(RadixThemesFlex,{align:"start",className:"rx-Stack",css:({ ["alignItems"] : "start" }),direction:"column",gap:"2"},jsx(RadixThemesText,{as:"p",css:({ ["fontWeight"] : "bold", ["fontSize"] : "1.2em", ["color"] : "white" })},"\ud83e\udd16 RAG Copilot"),jsx(RadixThemesText,{as:"p",css:({ ["color"] : "gray", ["fontSize"] : "0.9em" })},"AI-powered document search and knowledge retrieval chatbot.")),jsx(RadixThemesFlex,{css:({ ["flex"] : 1, ["justifySelf"] : "stretch", ["alignSelf"] : "stretch" })},),jsx(RadixThemesFlex,{align:"start",className:"rx-Stack",css:({ ["alignItems"] : "start" }),direction:"column",gap:"2"},jsx(RadixThemesText,{as:"p",css:({ ["fontWeight"] : "bold", ["color"] : "white" })},"Quick Links"),jsx(RadixThemesLink,{asChild:true,css:({ ["color"] : "gray", ["&:hover"] : ({ ["color"] : "var(--accent-8)" }) })},jsx(ReactRouterLink,{to:"/"},"Home")),jsx(RadixThemesLink,{asChild:true,css:({ ["color"] : "gray", ["&:hover"] : ({ ["color"] : "var(--accent-8)" }) })},jsx(ReactRouterLink,{to:"/upload"},"Upload")),jsx(RadixThemesLink,{asChild:true,css:({ ["color"] : "gray", ["&:hover"] : ({ ["color"] : "var(--accent-8)" }) })},jsx(ReactRouterLink,{to:"/chat"},"Chat")),jsx(RadixThemesLink,{asChild:true,css:({ ["color"] : "gray", ["&:hover"] : ({ ["color"] : "var(--accent-8)" }) })},jsx(ReactRouterLink,{to:"/history"},"History"))),jsx(RadixThemesFlex,{css:({ ["flex"] : 1, ["justifySelf"] : "stretch", ["alignSelf"] : "stretch" })},),jsx(RadixThemesFlex,{align:"start",className:"rx-Stack",css:({ ["alignItems"] : "start" }),direction:"column",gap:"2"},jsx(RadixThemesText,{as:"p",css:({ ["fontWeight"] : "bold", ["color"] : "white" })},"Contact"),jsx(RadixThemesText,{as:"p",css:({ ["color"] : "gray" })},"\ud83d\udce7 latheeshroy1@gmail.com"),jsx(RadixThemesText,{as:"p",css:({ ["color"] : "gray" })},"\ud83d\udc19 "))),jsx(RadixThemesSeparator,{css:({ ["borderColor"] : "gray" }),size:"4"},),jsx(RadixThemesText,{as:"p",css:({ ["color"] : "gray", ["fontSize"] : "0.85em", ["textAlign"] : "center" })},"\u00a9 2026 RAG Copilot. All rights reserved.")))),jsx("title",{},"ReflexRag | Chat"),jsx("meta",{content:"favicon.ico",property:"og:image"},))
  )
}