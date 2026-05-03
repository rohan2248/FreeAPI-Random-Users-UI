function UserCard({ user }) {
  return (
    <div className="bg-gray-300 rounded-2xl shadow-md w-full max-w-sm p-6">
      {/* Avatar + Name */}
      <div className="flex items-center gap-4 mb-5">
        <img
          src={user.picture.medium}
          alt="Profile"
          className="w-[72px] h-[72px] rounded-full border-2 border-gray-200 object-cover flex-shrink-0"
        />
        <div>
          <p className="text-[17px] font-medium text-gray-900">
            {user.name.title} {user.name.first} {user.name.last}
          </p>
          <p className="text-xs text-gray-500 mt-1">
            Age {user.dob.age} &nbsp;·&nbsp;
            <span className="text-indigo-600 font-mono">#{user.id}</span>
          </p>
        </div>
      </div>

      <hr className="border-gray-100 mb-4" />

      <div className="space-y-3">
        {/* Email */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center flex-shrink-0">
            <svg
              className="w-3.5 h-3.5 text-indigo-600"
              fill="none"
              viewBox="0 0 16 16"
            >
              <path
                d="M2 4l6 5 6-5M2 4h12v9H2V4z"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div>
            <p className="text-[10px] text-gray-400 tracking-widest">EMAIL</p>
            <p className="text-[13px] text-gray-800">{user.email}</p>
          </div>
        </div>

        {/* Phone */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center flex-shrink-0">
            <svg
              className="w-3.5 h-3.5 text-emerald-700"
              fill="none"
              viewBox="0 0 16 16"
            >
              <path
                d="M3 2h3l1 3-1.5 1.5a9 9 0 003 3L10 8l3 1v3a1 1 0 01-1 1A11 11 0 012 3a1 1 0 011-1z"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div>
            <p className="text-[10px] text-gray-400 tracking-widest">PHONE</p>
            <p className="text-[13px] text-gray-800">{user.phone}</p>
          </div>
        </div>

        {/* Gender + ID */}
        <div className="grid grid-cols-2 gap-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-pink-50 flex items-center justify-center flex-shrink-0">
              <svg
                className="w-3.5 h-3.5 text-pink-700"
                fill="none"
                viewBox="0 0 16 16"
              >
                <circle
                  cx="8"
                  cy="6"
                  r="3"
                  stroke="currentColor"
                  strokeWidth="1.4"
                />
                <path
                  d="M8 9v5M6 12h4"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div>
              <p className="text-[10px] text-gray-400 tracking-widest">
                GENDER
              </p>
              <p className="text-[13px] text-gray-800">{user.gender}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center flex-shrink-0">
              <svg
                className="w-3.5 h-3.5 text-amber-700"
                fill="none"
                viewBox="0 0 16 16"
              >
                <rect
                  x="2"
                  y="3"
                  width="12"
                  height="10"
                  rx="1.5"
                  stroke="currentColor"
                  strokeWidth="1.4"
                />
                <path
                  d="M5 7h6M5 10h4"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div>
              <p className="text-[10px] text-gray-400 tracking-widest">
                USER ID
              </p>
              <p className="text-[13px] text-gray-800 font-mono">{user.id}</p>
            </div>
          </div>
        </div>

        {/* Country + State */}
        <div className="grid grid-cols-2 gap-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center flex-shrink-0">
              <svg
                className="w-3.5 h-3.5 text-blue-700"
                fill="none"
                viewBox="0 0 16 16"
              >
                <circle
                  cx="8"
                  cy="8"
                  r="5.5"
                  stroke="currentColor"
                  strokeWidth="1.4"
                />
                <path
                  d="M2.5 8h11M8 2.5a9 9 0 010 11M8 2.5a9 9 0 000 11"
                  stroke="currentColor"
                  strokeWidth="1.4"
                />
              </svg>
            </div>
            <div>
              <p className="text-[10px] text-gray-400 tracking-widest">
                COUNTRY
              </p>
              <p className="text-[13px] text-gray-800">
                {user.location.country}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-rose-50 flex items-center justify-center flex-shrink-0">
              <svg
                className="w-3.5 h-3.5 text-rose-700"
                fill="none"
                viewBox="0 0 16 16"
              >
                <path
                  d="M8 2C5.79 2 4 3.79 4 6c0 3.25 4 8 4 8s4-4.75 4-8c0-2.21-1.79-4-4-4z"
                  stroke="currentColor"
                  strokeWidth="1.4"
                />
                <circle cx="8" cy="6" r="1.2" fill="currentColor" />
              </svg>
            </div>
            <div>
              <p className="text-[10px] text-gray-400 tracking-widest">STATE</p>
              <p className="text-[13px] text-gray-800">{user.location.state}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default UserCard;
