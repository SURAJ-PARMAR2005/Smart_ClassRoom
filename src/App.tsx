import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ClerkProvider, SignedIn, SignedOut, RedirectToSignIn } from '@clerk/clerk-react';
import { Sidebar } from './components/layout/Sidebar';
import Dashboard from './pages/Dashboard';
import ClassroomView from './pages/ClassroomView';
import Admin from './pages/Admin';
import Reports from './pages/Reports';

// Access env variables safely
const clerkPubKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

if (!clerkPubKey) {
    console.error("Missing Publishable Key");
}

function Layout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex h-screen bg-neutral-50 text-neutral-900 font-sans overflow-hidden selection:bg-neutral-200 selection:text-black">
            <Sidebar />
            <main className="flex-1 flex flex-col min-w-0 bg-neutral-50/50">
                {children}
            </main>
        </div>
    );
}

function App() {
    return (
        <ClerkProvider publishableKey={clerkPubKey}>
            <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
                <Routes>
                    <Route
                        path="/"
                        element={
                            <>
                                <SignedIn>
                                    <Layout>
                                        <Dashboard />
                                    </Layout>
                                </SignedIn>
                                <SignedOut>
                                    <RedirectToSignIn />
                                </SignedOut>
                            </>
                        }
                    />
                    <Route
                        path="/classroom/:id"
                        element={
                            <>
                                <SignedIn>
                                    <ClassroomView />
                                </SignedIn>
                                <SignedOut>
                                    <RedirectToSignIn />
                                </SignedOut>
                            </>
                        }
                    />
                    <Route
                        path="/reports"
                        element={
                            <>
                                <SignedIn>
                                    <Layout>
                                        <Reports />
                                    </Layout>
                                </SignedIn>
                                <SignedOut>
                                    <RedirectToSignIn />
                                </SignedOut>
                            </>
                        }
                    />
                    <Route
                        path="/admin"
                        element={
                            <>
                                <SignedIn>
                                    <Layout>
                                        <Admin />
                                    </Layout>
                                </SignedIn>
                                <SignedOut>
                                    <RedirectToSignIn />
                                </SignedOut>
                            </>
                        }
                    />
                </Routes>
            </Router>
        </ClerkProvider>
    );
}

export default App;
