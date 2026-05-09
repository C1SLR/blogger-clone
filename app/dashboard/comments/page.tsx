"use client";

import { MessageSquare, User, Clock } from "lucide-react";

const dummyComments = [
  {
    id: 1,
    user: "Sarah Jenkins",
    post: "How to Build a Modern Blog",
    content: "This guide was incredibly helpful! Looking forward to more content.",
    time: "2 hours ago",
  },
  {
    id: 2,
    user: "Michael Chen",
    post: "Design Trends 2026",
    content: "Great insights on the future of web aesthetics.",
    time: "5 hours ago",
  },
  {
    id: 3,
    user: "Alex Rivera",
    post: "How to Build a Modern Blog",
    content: "Can you explain more about the deployment process?",
    time: "1 day ago",
  },
];

export default function CommentsPage() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-zinc-900 mb-8">Comments</h1>
      
      <div className="bg-white rounded-xl border border-zinc-200 shadow-sm overflow-hidden">
        {dummyComments.length > 0 ? (
          <div className="divide-y divide-zinc-100">
            {dummyComments.map((comment) => (
              <div key={comment.id} className="p-6 hover:bg-zinc-50 transition">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-zinc-100 flex items-center justify-center">
                      <User className="h-5 w-5 text-zinc-400" />
                    </div>
                    <div>
                      <p className="font-semibold text-zinc-900">{comment.user}</p>
                      <p className="text-xs text-zinc-500">on <span className="text-[#ff8000]">{comment.post}</span></p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-zinc-400">
                    <Clock className="h-3 w-3" />
                    {comment.time}
                  </div>
                </div>
                <p className="text-zinc-600 text-sm pl-13">
                  {comment.content}
                </p>
                <div className="mt-4 flex gap-4 pl-13">
                  <button className="text-xs font-semibold text-zinc-500 hover:text-zinc-900">Reply</button>
                  <button className="text-xs font-semibold text-zinc-500 hover:text-red-600">Delete</button>
                  <button className="text-xs font-semibold text-zinc-500 hover:text-zinc-900">Mark as Spam</button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-20 text-center">
            <MessageSquare className="h-16 w-16 text-zinc-100 mx-auto mb-4" />
            <p className="text-zinc-500">No comments to display</p>
          </div>
        )}
      </div>
    </div>
  );
}
