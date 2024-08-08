import React from "react";
import ElementsLayout from "../../components/Layout/ElementsLayout";
import ElementsBreadcrumb from "../../components/Layout/ElementsBreadcrumb";
import AppDownload from "../../components/Cta/AppDownload";
import DownloadHRM from "../../components/Cta/DownloadHRM";
import AppDownloadTwo from "../../components/Cta/AppDownloadTwo";
import PosDownload from "../../components/Cta/PosDownload";

export default function GetApp() {
  return (
    <ElementsLayout>
      <ElementsBreadcrumb title="Get App" />
      <AppDownload />
      <DownloadHRM />
      <AppDownloadTwo hasSpace={true} />
      <PosDownload />
    </ElementsLayout>
  );
}
