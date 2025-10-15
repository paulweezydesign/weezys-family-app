import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import { ThemeProvider } from "./components/ui/theme-provider"
import { Toaster } from "./components/ui/toaster"
import { AuthProvider } from "./contexts/AuthContext"
import { Login } from "./pages/Login"
import { Register } from "./pages/Register"
import { ProtectedRoute } from "./components/ProtectedRoute"
import { Layout } from "./components/Layout"
import { Dashboard } from "./pages/Dashboard"
import { ChoreBoard } from "./pages/ChoreBoard"
import { Chat } from "./pages/Chat"
import { ChatRoom } from "./pages/ChatRoom"
import { FamilyBlog } from "./pages/FamilyBlog"
import { BlogPost } from "./pages/BlogPost"
import { BlogEditor } from "./pages/BlogEditor"
import { WidgetBuilder } from "./pages/WidgetBuilder"
import { AccessibilitySettings } from "./pages/AccessibilitySettings"
import { NotFound } from "./pages/NotFound"

function App() {
  return (
    <AuthProvider>
      <ThemeProvider defaultTheme="light" storageKey="ui-theme">
        <Router>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/" element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }>
              <Route index element={<Dashboard />} />
              <Route path="chores" element={<ChoreBoard />} />
              <Route path="chat" element={<Chat />} />
              <Route path="chat/:roomId" element={<ChatRoom />} />
              <Route path="blog" element={<FamilyBlog />} />
              <Route path="blog/post/:postId" element={<BlogPost />} />
              <Route path="blog/editor" element={<BlogEditor />} />
              <Route path="blog/editor/:postId" element={<BlogEditor />} />
              <Route path="widget-builder" element={<WidgetBuilder />} />
              <Route path="widget-builder/:widgetId" element={<WidgetBuilder />} />
              <Route path="settings/accessibility" element={<AccessibilitySettings />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </Router>
        <Toaster />
      </ThemeProvider>
    </AuthProvider>
  )
}

export default App