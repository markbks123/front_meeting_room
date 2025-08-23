"use client";

import { Provider as ReduxProvider } from "react-redux";
import { AbstractIntlMessages, NextIntlClientProvider } from "next-intl";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import store from "@/store/store";

export default function Providers({
  children,
  locale,
  messages,
}: {
  children: React.ReactNode;
  locale: string;
  messages: AbstractIntlMessages;
}) {
  return (
    <ReduxProvider store={store}   >
      <NextIntlClientProvider locale={locale} messages={messages} >
        <AntdRegistry>{children}</AntdRegistry>
      </NextIntlClientProvider>
    </ReduxProvider>
  );
}
