import React from "react";
import { Composition } from "remotion";
import { VoiceOverMontage } from "./components/VoiceOverMontage";
import { TalkingHeadMontage } from "./components/TalkingHeadMontage";
import { OsiVsTcpIpMontage } from "./components/OsiVsTcpIpMontage";
import { CollegeVsMarketMontage } from "./components/CollegeVsMarketMontage";
import { GamingLaptopTrapMontage } from "./components/GamingLaptopTrapMontage";
import { CoursesTrapMontage } from "./components/CoursesTrapMontage";
import { OnlineFineWebsiteMontage } from "./components/OnlineFineWebsiteMontage";
import {
  InstinctAiAgentMontage,
  InstinctReelsThumbnail,
} from "./components/InstinctAiAgentMontage";
import {
  ClientContractMontage,
  ClientContractReelsThumbnail,
} from "./components/ClientContractMontage";
import { WebsiteTestingMontage } from "./components/WebsiteTestingMontage";
import { Vid8Montage } from "./components/Vid8Montage";
import { Vid9Montage } from "./components/Vid9Montage";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* الفيديو التاسع (vid9): ويب سايت بيتكلم salama7.vercel.app - مهندس محمد سلامة (52.2 ثانية - Reels 9:16) */}
      <Composition
        id="Vid9Reels"
        component={Vid9Montage}
        durationInFrames={1567}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* الفيديو الثامن (vid8): بديل IDM المجاني Mister Download Manager (MDM) - مهندس محمد سلامة (61.2 ثانية - Reels 9:16) */}
      <Composition
        id="Vid8Reels"
        component={Vid8Montage}
        durationInFrames={1836}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* الفيديو السابع (vid7): اختبار الموقع قبل التسليم (Responsive + Forms + Refresh) - مهندس محمد سلامة (48.4 ثانية - Reels 9:16) */}
      <Composition
        id="WebsiteTestingReels"
        component={WebsiteTestingMontage}
        durationInFrames={1452}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* ثامبنيل الفيديو السادس (vid6): عقد العميل وفخ التعديلات وشات واتساب 3D */}
      <Composition
        id="ClientContractReelsThumb"
        component={ClientContractReelsThumbnail}
        durationInFrames={1}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* الفيديو السادس (vid6): عقد العميل وفخ التعديلات وشات واتساب 3D - مهندس محمد سلامة (52.9 ثانية - Reels 9:16) */}
      <Composition
        id="ClientContractReels"
        component={ClientContractMontage}
        durationInFrames={1588}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* ثامبنيل الفيديو الخامس (vid5): بصورة المهندس محمد سلامة الحقيقية 100% ولوجو Instinct الأصلي */}
      <Composition
        id="InstinctReelsThumb"
        component={InstinctReelsThumbnail}
        durationInFrames={1}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* الفيديو الخامس (vid5): Instinct Personal AI Agent وتجربة واتساب الذكية - مهندس محمد سلامة (75.4 ثانية - Reels 9:16) */}
      <Composition
        id="InstinctAiAgentReels"
        component={InstinctAiAgentMontage}
        durationInFrames={2262}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* الفيديو الرابع (vid4): غرامة السعر على الخاص 500 ألف جنيه وحل الويب سايت - مهندس محمد سلامة (94.7 ثانية - Reels 9:16) */}
      <Composition
        id="OnlineFineWebsiteReels"
        component={OnlineFineWebsiteMontage}
        durationInFrames={2841}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* الفيديو الثالث (vid3): فخ الكورسات ووهم التعلم بدون تطبيق - مهندس محمد سلامة (84.9 ثانية - Reels 9:16) */}
      <Composition
        id="CoursesTrapReels"
        component={CoursesTrapMontage}
        durationInFrames={2547}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* الفيديو الثاني (vid2): فخ اللابتوب الجيمنج لطلاب حاسبات - مهندس محمد سلامة (110.4 ثانية - Reels 9:16) */}
      <Composition
        id="GamingLaptopTrapReels"
        component={GamingLaptopTrapMontage}
        durationInFrames={3312}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* الفيديو السابق: الكلية vs سوق العمل البرمجي - مهندس محمد سلامة (91.5 ثانية - Reels 9:16) */}
      <Composition
        id="CollegeVsMarketReels"
        component={CollegeVsMarketMontage}
        durationInFrames={2745}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* فيديو: الفرق بين OSI Model و TCP/IP Model - مهندس محمد سلامة (Reels 9:16 - 56 ثانية) */}
      <Composition
        id="OsiVsTcpIpReels"
        component={OsiVsTcpIpMontage}
        durationInFrames={1680}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* فيديو: الفرق بين OSI Model و TCP/IP Model - مهندس محمد سلامة (YouTube 16:9 - 56 ثانية) */}
      <Composition
        id="OsiVsTcpIpYouTube"
        component={OsiVsTcpIpMontage}
        durationInFrames={1680}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* القوالب الافتراضية الأخرى */}
      <Composition
        id="VoiceOverReels"
        component={VoiceOverMontage}
        durationInFrames={540}
        fps={60}
        width={1080}
        height={1920}
        defaultProps={{
          title: "استوديو المونتاج البرمجي الذكي",
          subtitle: "أنميشن • ترانزيشن • كابشن عربي • تحويل الكود لفيديو 60FPS",
          accentColor: "#FACC15",
        }}
      />

      <Composition
        id="VoiceOverYouTube"
        component={VoiceOverMontage}
        durationInFrames={540}
        fps={60}
        width={1920}
        height={1080}
        defaultProps={{
          title: "استوديو المونتاج البرمجي الذكي",
          subtitle: "أنميشن • ترانزيشن • كابشن عربي • تحويل الكود لفيديو 60FPS",
          accentColor: "#FACC15",
        }}
      />

      <Composition
        id="TalkingHeadReels"
        component={TalkingHeadMontage}
        durationInFrames={540}
        fps={60}
        width={1080}
        height={1920}
        defaultProps={{
          speakerName: "مهندس محمد سلامة",
          speakerRole: "مهندس شبكات ومطور برمجيات",
          accentColor: "#F2EBE0",
        }}
      />

      <Composition
        id="TalkingHeadYouTube"
        component={TalkingHeadMontage}
        durationInFrames={540}
        fps={60}
        width={1920}
        height={1080}
        defaultProps={{
          speakerName: "مهندس محمد سلامة",
          speakerRole: "مطور برمجيات",
          accentColor: "#F2EBE0",
        }}
      />
    </>
  );
};
