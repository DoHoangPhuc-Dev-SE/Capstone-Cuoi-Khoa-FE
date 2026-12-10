
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import Sidebar from "@/components/layout/Sidebar";
import ProfileHeader from "@/components/profile/ProfileHeader";
import ProfileInfo from "@/components/profile/ProfileInfo";
import ProfileDescription from "@/components/profile/ProfileDescription";
import ProfileSkill from "@/components/profile/ProfileSkill";
import ProfilePortfolio from "@/components/profile/ProfilePortfolio";
import ProfileReviews from "@/components/profile/ProfileReviews";
import { authService } from "@/services/authService";
import { getAccessToken, getStoredUser } from "@/lib/authStorage";
import { setCredentials } from "@/redux/slices";

// Chuẩn hóa dữ liệu user, hỗ trợ cả trường hợp API trả về object lồng trong thuộc tính user.
function resolveUser(rawUser) {
  if (!rawUser || typeof rawUser !== "object") return null;
  return rawUser.user || rawUser;
}

export default function ProfilePage() {
  const dispatch = useDispatch();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    let active = true;

    async function loadProfile() {
      setLoading(true);
      setErrorMessage("");

      const token = getAccessToken();
      const stored = resolveUser(getStoredUser());
      const userId = stored?.id || stored?._id;

      // Nếu không có thông tin đăng nhập thì không thể tải hồ sơ.
      if (!token && !userId) {
        if (active) {
          setProfile(null);
          setLoading(false);
        }
        return;
      }

      // Hiển thị dữ liệu đã lưu trước trong khi chờ lấy thông tin mới từ API.
      if (stored && active) {
        setProfile(stored);
      }

      if (userId) {
        try {
          const freshUser = resolveUser(await authService.getUserById(userId));
          if (active && freshUser) {
            const merged = { ...stored, ...freshUser };
            setProfile(merged);
            dispatch(setCredentials({ user: merged, token }));
          }
        } catch (err) {
          if (active && !stored) {
            setErrorMessage(err?.message || "Không thể tải thông tin hồ sơ.");
          }
        }
      }

      if (active) {
        setLoading(false);
      }
    }

    loadProfile();

    // Ngăn cập nhật state nếu component đã bị unmount.
    return () => {
      active = false;
    };
  }, [dispatch]);

  async function handleUpdateProfile(patchData) {
    const userId = profile?.id || profile?._id;
    if (!userId) {
      setErrorMessage("Không tìm thấy ID tài khoản để cập nhật.");
      return false;
    }

    setSaving(true);
    setErrorMessage("");
    setStatusMessage("");

    try {
      // Kết hợp thông tin hiện tại với các trường vừa được chỉnh sửa.
      const nextPayload = { ...profile, ...patchData };
      const updatedRaw = await authService.updateUserById(userId, nextPayload);
      const updatedUser = resolveUser(updatedRaw) || nextPayload;
      const mergedUser = { ...nextPayload, ...updatedUser };

      // Cập nhật hồ sơ trên giao diện và đồng bộ lại thông tin đăng nhập trong Redux.
      setProfile(mergedUser);
      dispatch(setCredentials({ user: mergedUser, token: getAccessToken() }));
      setStatusMessage("Cập nhật hồ sơ thành công.");
      return true;
    } catch (err) {
      setErrorMessage(err?.message || "Cập nhật hồ sơ thất bại.");
      return false;
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 lg:flex-row lg:items-start">
        <Sidebar />

        <div className="flex-1 space-y-6">
          <h1 className="text-3xl font-bold text-gray-900">Hồ sơ cá nhân</h1>

          {statusMessage && (
            <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-800">
              {statusMessage}
            </div>
          )}

          {errorMessage && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
              {errorMessage}
            </div>
          )}

          {loading ? (
            <div className="rounded-xl border border-gray-200 bg-white p-6 text-sm text-gray-500 shadow-sm">
              Đang tải thông tin hồ sơ...
            </div>
          ) : !profile ? (
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <p className="text-sm text-gray-700">
                Bạn cần đăng nhập để xem và chỉnh sửa hồ sơ cá nhân.
              </p>
              <Link
                href="/login"
                className="mt-4 inline-block rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-green-700"
              >
                Đi tới trang đăng nhập
              </Link>
            </div>
          ) : (
            <>
              <ProfileHeader user={profile} />

              <ProfileInfo
                user={profile}
                saving={saving}
                onSave={handleUpdateProfile}
              />

              <ProfileDescription
                description={profile.bio || profile.description || ""}
                saving={saving}
                onSave={(bio) => handleUpdateProfile({ bio })}
              />

              <ProfileSkill
                skills={profile.skill || profile.skills || []}
                saving={saving}
                onSave={(skill) => handleUpdateProfile({ skill })}
              />

              <ProfilePortfolio portfolio={[]} />

              <ProfileReviews reviews={[]} />
            </>
          )}
        </div>
      </div>
    </main>
  );
}
