"use client"
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useDispatch, useSelector } from "react-redux";
import { setLanguage } from "@/store/slices/language/languageSlice";
import { RootState } from "@/store/store";

export default function HomePage() {
  const dispatch = useDispatch();
  const locale = useSelector((state: RootState) => state.language.locale);

  return (
    <div>
      <p>Current language: {locale}</p>
      <button onClick={() => dispatch(setLanguage("en"))}>English</button>
      <button onClick={() => dispatch(setLanguage("th"))}>ไทย</button>
    </div>
  );
}
