import React from "react";
import ReactDOM from "react-dom/client";
import "@mysten/dapp-kit/dist/index.css";
import "@radix-ui/themes/styles.css";

import { SuiClientProvider, WalletProvider } from "@mysten/dapp-kit";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Theme } from "@radix-ui/themes";
import App from "./App.tsx";
import { networkConfig } from "./networkConfig.ts";
import {BrowserRouter, Route,  Routes} from "react-router-dom";
import Celebrate from "./pages/Celebrate.tsx";
import MintBirthday from "./pages/MintBirthday.tsx";
import BirthdayWall from "./pages/BirthdayWall.tsx";

const queryClient = new QueryClient();

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Theme appearance="dark">
      <QueryClientProvider client={queryClient}>
        <SuiClientProvider networks={networkConfig} defaultNetwork="testnet">
          <WalletProvider autoConnect>
              <BrowserRouter>
                  <Routes>
                      <Route path={"/"} element={<App />} />
                      <Route path="/pages/celebrate" element={< Celebrate/>} />
                      <Route path="/pages/MintBirthday" element={< MintBirthday/>} />
                      <Route path="/pages/BirthdayWall" element={< BirthdayWall/>} />
                  </Routes>
              </BrowserRouter>
            {/*<App />*/}
          </WalletProvider>
        </SuiClientProvider>
      </QueryClientProvider>
    </Theme>
  </React.StrictMode>,
);
