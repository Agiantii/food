import imgImage5 from "figma:asset/99c9f84ee8078c846202ac58c8a6d1f78e6f7ec4.png";
import imgImage9 from "figma:asset/2defe8063ec0bbd226dae2fdc6c106b02d9dbecb.png";
import imgImage10 from "figma:asset/f4e6560bd4ab48827f39ee39bfa04a4784c54fcb.png";
import imgImage11 from "figma:asset/41651e6a233993c6e4487469253a73d629b36ed1.png";
import imgImage12 from "figma:asset/1e38cb014e7f8a5ae66b09b7894208999f97b127.png";
import imgImage14 from "figma:asset/49cfe6f2cce8fb00c3c452d9c76cd567a5b77113.png";
import imgImage15 from "figma:asset/694b01b5aff9ab874d8957d9e616944b909dfe08.png";
import imgImage16 from "figma:asset/dc1d3ccfeca17446c58e9bc6801946689e5bb9f5.png";
import imgImage17 from "figma:asset/9e0370cea4820a4e26b7c6382fcd97958a907aba.png";
import imgImage18 from "figma:asset/c1a0dfa477c98938ffd1e2f6eda61e7493d69bc7.png";
import imgImage19 from "figma:asset/04d9e5913fee9fab310a7f206522a8d339989bba.png";
import imgImage21 from "figma:asset/ad778017e7a969d1eaa4e7cc04db2136186cffe4.png";
import imgImage22 from "figma:asset/36e1442ca12b19e5277cc3911a8b9a5e0507978d.png";
import imgImage23 from "figma:asset/da97454ce913a900ddde2b76ea3c959a38a38003.png";
import imgImage24 from "figma:asset/6636aaccf527876a94d8deac8d96c19f1bb9f781.png";
import imgImage25 from "figma:asset/a83466af837a25130157ef243ef16e8c5be3e886.png";
import imgImage26 from "figma:asset/56c8c49bfd0b3290ad160c7de8f9c3cd24587463.png";
import imgImage27 from "figma:asset/44e5a2bfa7ec8d057730a5bee4d7cc3f9659070f.png";
import { imgImage13, imgImage20 } from "./svg-z62tu";

function Frame2() {
  return (
    <div className="content-stretch flex flex-col gap-[75px] h-[522px] items-center leading-[0] not-italic relative shrink-0 text-black w-[475px]">
      <div className="flex flex-col font-['STXingkai:Regular',sans-serif] justify-center relative shrink-0 text-[96px] text-center w-full">
        <p className="leading-[normal]">食为天</p>
      </div>
      <div className="flex flex-col font-['KaiTi:Regular',sans-serif] justify-center relative shrink-0 text-[46.79px] w-full">
        <p className="leading-[normal]">四大菜系,是鲁菜、川菜、粤菜、淮扬菜的总称。</p>
      </div>
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex items-center p-[10px] relative shrink-0">
      <Frame2 />
    </div>
  );
}

function HomeHeroCard() {
  return (
    <div className="absolute content-stretch flex gap-[99px] items-center left-[66px] top-[202px]" data-name="home-hero-card">
      <Frame3 />
      <div className="h-[798px] relative rounded-[40px] shrink-0 w-[1154px]" data-name="image 5">
        <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[40px]">
          <img alt="" className="absolute h-[110.17%] left-[-14.24%] max-w-none top-[0.02%] w-[114.24%]" src={imgImage5} />
        </div>
      </div>
    </div>
  );
}

function Frame() {
  return (
    <div className="absolute content-stretch flex font-['FangSong:Regular',sans-serif] gap-[9.744px] items-center justify-center leading-[0] left-[1187px] not-italic text-[#7d3a3a] text-[48.718px] top-[77px] w-[581.054px]">
      <div className="flex flex-col h-[38px] justify-center relative shrink-0 w-[151.513px]">
        <p className="leading-[normal]">首页</p>
      </div>
      <div className="flex flex-col h-[38px] justify-center relative shrink-0 w-[151.513px]">
        <p className="leading-[normal]">川菜</p>
      </div>
      <div className="flex flex-col h-[38px] justify-center relative shrink-0 w-[151.513px]">
        <p className="leading-[normal]">鲁菜</p>
      </div>
      <div className="flex flex-col h-[38px] justify-center relative shrink-0 w-[151.513px]">
        <p className="leading-[normal]">粤菜</p>
      </div>
      <div className="flex flex-col h-[38px] justify-center relative shrink-0 w-[151.513px]">
        <p className="leading-[normal]">淮扬菜</p>
      </div>
    </div>
  );
}

function Nav() {
  return (
    <div className="absolute bg-[#ff774e] inset-0 overflow-clip" data-name="nav">
      <Frame />
      <div className="absolute h-[149px] left-[72px] rounded-[90px] top-[10px] w-[174px]" data-name="image 9">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[90px] size-full" src={imgImage9} />
      </div>
    </div>
  );
}

function Nav1() {
  return (
    <div className="absolute h-[170px] left-0 top-0 w-[1920px]" data-name="nav">
      <Nav />
    </div>
  );
}

function SliceText() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[27px] items-center left-[159px] top-[1200px] w-[1591px]" data-name="slice-text">
      <div className="flex flex-col font-['STXingkai:Regular',sans-serif] h-[132px] justify-center leading-[0] not-italic relative shrink-0 text-[100px] text-center text-white w-full">
        <p className="leading-[normal]">{` 川`}</p>
      </div>
      <div className="flex h-[4px] items-center justify-center relative shrink-0 w-[549px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[0.417deg]">
          <div className="h-0 relative w-[549.015px]">
            <div className="absolute inset-[-4px_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 549.015 8">
                <path d="M0 4H549.015" id="Line 2" stroke="var(--stroke-0, #ED5126)" strokeWidth="8" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ChuanCardLeft() {
  return (
    <div className="content-stretch flex gap-[464px] items-center relative shrink-0 w-full" data-name="chuan-card-left">
      <div className="flex flex-col font-['Tensentype_FanXiaoGeKaiShuF:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#ed5126] text-[114.968px] text-center w-[184.701px]">
        <p className="leading-[normal]">上河帮菜</p>
      </div>
      <div className="h-[629px] relative rounded-[179.283px] shrink-0 w-[908px]" data-name="image 10">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[179.283px] size-full" src={imgImage10} />
      </div>
    </div>
  );
}

function ChuanCardRight() {
  return (
    <div className="content-stretch flex gap-[464px] items-center relative shrink-0 w-full" data-name="chuan-card-right">
      <div className="h-[563px] relative rounded-[160.946px] shrink-0 w-[813px]" data-name="image 10">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[160.946px] size-full" src={imgImage11} />
      </div>
      <div className="flex flex-col font-['Tensentype_FanXiaoGeKaiShuF:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#ed5126] text-[103.209px] text-center w-[165.81px]">
        <p className="leading-[normal]">自贡盐帮菜</p>
      </div>
    </div>
  );
}

function ChuanCardLeft1() {
  return (
    <div className="content-stretch flex gap-[464px] items-center relative shrink-0 w-full" data-name="chuan-card-left">
      <div className="flex flex-col font-['Tensentype_FanXiaoGeKaiShuF:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#ed5126] text-[114.968px] text-center w-[184.701px]">
        <p className="leading-[normal]">下河帮菜</p>
      </div>
      <div className="h-[629px] relative rounded-[179.283px] shrink-0 w-[908px]" data-name="image 10">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[179.283px] size-full" src={imgImage12} />
      </div>
    </div>
  );
}

function ChuamMainCards() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[171px] items-start left-[109px] top-[1504px] w-[1728px]" data-name="chuam-main-cards">
      <ChuanCardLeft />
      <ChuanCardRight />
      <ChuanCardLeft1 />
    </div>
  );
}

function SliceText1() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[27px] items-center left-[177px] top-[3946px] w-[1591px]" data-name="slice-text">
      <div className="flex flex-col font-['STXingkai:Regular',sans-serif] h-[132px] justify-center leading-[0] not-italic relative shrink-0 text-[100px] text-center text-white w-full">
        <p className="leading-[normal]">鲁</p>
      </div>
      <div className="flex h-[4px] items-center justify-center relative shrink-0 w-[549px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[0.417deg]">
          <div className="h-0 relative w-[549.015px]">
            <div className="absolute inset-[-4px_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 549.015 8">
                <path d="M0 4H549.015" id="Line 2" stroke="var(--stroke-0, #ED5126)" strokeWidth="8" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Group() {
  return (
    <div className="absolute contents left-[96px] top-[4194px]">
      <div className="absolute flex h-[686.169px] items-center justify-center left-[902.83px] top-[4653px] w-[960.916px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[14.216deg]">
          <div className="h-[488.044px] relative rounded-[180px] w-[867.633px]" data-name="image 14">
            <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[180px] size-full" src={imgImage14} />
          </div>
        </div>
      </div>
      <div className="absolute flex h-[644.597px] items-center justify-center left-[177.83px] top-[4194px] w-[944.802px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[349.002deg]">
          <div className="h-[488.044px] relative rounded-[180px] w-[867.633px]" data-name="image 15">
            <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[180px] size-full" src={imgImage15} />
          </div>
        </div>
      </div>
      <div className="absolute flex h-[732.571px] items-center justify-center left-[907.83px] top-[5526px] w-[976.069px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[18.026deg]">
          <div className="h-[488.044px] relative rounded-[180px] w-[867.633px]" data-name="image 16">
            <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[180px] size-full" src={imgImage16} />
          </div>
        </div>
      </div>
      <div className="absolute flex h-[662.566px] items-center justify-center left-[167.83px] top-[5105px] w-[952.035px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[347.631deg]">
          <div className="h-[488.044px] relative rounded-[180px] w-[867.633px]" data-name="image 17">
            <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[180px] size-full" src={imgImage17} />
          </div>
        </div>
      </div>
      <div className="absolute flex h-[776.074px] items-center justify-center left-[96px] top-[5923.77px] w-[986.979px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[338.134deg]">
          <div className="h-[488.044px] relative rounded-[180px] w-[867.633px]" data-name="image 18">
            <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[180px] size-full" src={imgImage18} />
          </div>
        </div>
      </div>
    </div>
  );
}

function Group6() {
  return (
    <div className="absolute contents left-[96px] top-[3946px]">
      <SliceText1 />
      <Group />
    </div>
  );
}

function SliceText2() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[27px] items-center left-[177px] top-[7018px] w-[1591px]" data-name="slice-text">
      <div className="flex flex-col font-['STXingkai:Regular',sans-serif] h-[132px] justify-center leading-[0] not-italic relative shrink-0 text-[100px] text-center text-white w-full">
        <p className="leading-[normal]">{` 粤`}</p>
      </div>
      <div className="flex h-[4px] items-center justify-center relative shrink-0 w-[549px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[0.417deg]">
          <div className="h-0 relative w-[549.015px]">
            <div className="absolute inset-[-4px_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 549.015 8">
                <path d="M0 4H549.015" id="Line 2" stroke="var(--stroke-0, #ED5126)" strokeWidth="8" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MaskGroup() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-name="Mask group">
      <div className="[grid-area:1_/_1] flex h-[524.07px] items-center justify-center ml-[1.07px] mt-[-91px] relative w-[739.863px]">
        <div className="flex-none rotate-[180deg] scale-y-[-100%]">
          <div className="h-[524.07px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-1.07px_91px] mask-size-[740.608px_436.739px] relative w-[739.863px]" data-name="image 12" style={{ maskImage: `url('${imgImage13}')` }}>
            <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgImage19} />
          </div>
        </div>
      </div>
    </div>
  );
}

function LuCard() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[20.111px] items-center left-0 top-[8065px] w-[960px]" data-name="lu-card1">
      <MaskGroup />
      <div className="flex flex-col font-['Tensentype_FanXiaoGeKaiShuF:Regular',sans-serif] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#ed5126] text-[52.303px] text-center w-[min-content]">
        <p className="leading-[normal]">潮州菜</p>
      </div>
      <div className="h-0 relative shrink-0 w-[297.64px]">
        <div className="absolute inset-[-4.02px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 297.64 4.02216">
            <line id="Line 3" stroke="var(--stroke-0, white)" strokeWidth="4.02216" x2="297.64" y1="2.01108" y2="2.01108" />
          </svg>
        </div>
      </div>
      <div className="flex flex-col font-['Tensentype_FanXiaoGeKaiShuF:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[37.313px] text-black text-center w-[808px]">
        <p className="leading-[normal]">潮州菜食材讲究、选料广博、做工精细、中西结合、质鲜味美、注重养生，着意追求色香味俱全，有中国最高端菜系之称</p>
      </div>
    </div>
  );
}

function MaskGroup1() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative" data-name="Mask group">
      <div className="[grid-area:1_/_1] h-[524.07px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0.325px_91px] mask-size-[740.608px_436.739px] ml-[1.07px] mt-[-91px] relative w-[739.863px]" data-name="image 12" style={{ maskImage: `url('${imgImage20}')` }}>
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgImage21} />
      </div>
    </div>
  );
}

function LuCard1() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[20.111px] items-center left-[884px] top-[7312px] w-[960px]" data-name="lu-card1">
      <div className="flex items-center justify-center leading-[0] relative shrink-0">
        <div className="flex-none rotate-[180deg] scale-y-[-100%]">
          <MaskGroup1 />
        </div>
      </div>
      <div className="flex flex-col font-['Tensentype_FanXiaoGeKaiShuF:Regular',sans-serif] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#ed5126] text-[52.303px] text-center w-[min-content]">
        <p className="leading-[normal]">广州菜</p>
      </div>
      <div className="h-0 relative shrink-0 w-[297.64px]">
        <div className="absolute inset-[-4.02px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 297.64 4.02216">
            <line id="Line 3" stroke="var(--stroke-0, white)" strokeWidth="4.02216" x2="297.64" y1="2.01108" y2="2.01108" />
          </svg>
        </div>
      </div>
      <div className="flex flex-col font-['Tensentype_FanXiaoGeKaiShuF:Regular',sans-serif] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[37.313px] text-black text-center w-[min-content]">
        <p className="leading-[normal]">广州菜又称广府菜（即广州府菜），是粤菜的代表，源自中原，取百家之长，烹调技艺多样善变</p>
      </div>
    </div>
  );
}

function MaskGroup2() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative" data-name="Mask group">
      <div className="[grid-area:1_/_1] h-[524.07px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0.325px_91px] mask-size-[740.608px_436.739px] ml-[1.07px] mt-[-91px] relative w-[739.863px]" data-name="image 12" style={{ maskImage: `url('${imgImage20}')` }}>
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgImage22} />
      </div>
    </div>
  );
}

function LuCard2() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[20.111px] items-center left-[884px] top-[8921px] w-[960px]" data-name="lu-card1">
      <div className="flex items-center justify-center leading-[0] relative shrink-0">
        <div className="flex-none rotate-[180deg] scale-y-[-100%]">
          <MaskGroup2 />
        </div>
      </div>
      <div className="flex flex-col font-['Tensentype_FanXiaoGeKaiShuF:Regular',sans-serif] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#ed5126] text-[52.303px] text-center w-[min-content]">
        <p className="leading-[normal]">客家菜</p>
      </div>
      <div className="h-0 relative shrink-0 w-[297.64px]">
        <div className="absolute inset-[-4.02px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 297.64 4.02216">
            <line id="Line 3" stroke="var(--stroke-0, white)" strokeWidth="4.02216" x2="297.64" y1="2.01108" y2="2.01108" />
          </svg>
        </div>
      </div>
      <div className="flex flex-col font-['Tensentype_FanXiaoGeKaiShuF:Regular',sans-serif] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[37.313px] text-black text-center w-[min-content]">
        <p className="leading-[normal]">客家菜，如同客家语一样古老，是中华汉族饮食文化重要组成部分，是中原汉人迁徙南方定居下来后创造出一种新的饮食文化。客家菜可分为“山系”“水系”“散客菜”。</p>
      </div>
    </div>
  );
}

function LuCards() {
  return (
    <div className="absolute contents left-0 top-[7312px]" data-name="lu-cards">
      <LuCard />
      <LuCard1 />
      <LuCard2 />
    </div>
  );
}

function Group4() {
  return (
    <div className="absolute contents left-0 top-[7018px]">
      <SliceText2 />
      <LuCards />
    </div>
  );
}

function SliceText3() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[27px] items-center left-[182px] top-[9980px] w-[1591px]" data-name="slice-text">
      <div className="flex flex-col font-['STXingkai:Regular',sans-serif] h-[132px] justify-center leading-[0] not-italic relative shrink-0 text-[100px] text-center text-white w-full">
        <p className="leading-[normal]">{` 淮扬`}</p>
      </div>
      <div className="flex h-[4px] items-center justify-center relative shrink-0 w-[549px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[0.417deg]">
          <div className="h-0 relative w-[549.015px]">
            <div className="absolute inset-[-4px_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 549.015 8">
                <path d="M0 4H549.015" id="Line 2" stroke="var(--stroke-0, #ED5126)" strokeWidth="8" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute contents left-[177px] top-[10302px]">
      <div className="absolute h-[329px] left-[177px] rounded-[137px] top-[10302px] w-[439.285px]" data-name="image 19">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[137px] size-full" src={imgImage23} />
      </div>
      <div className="absolute h-[256px] left-[225px] rounded-[137px] top-[10821px] w-[342px]" data-name="image 20">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[137px] size-full" src={imgImage24} />
      </div>
      <div className="absolute h-[419px] left-[1290px] rounded-[137px] top-[10402px] w-[559px]" data-name="image 24">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[137px] size-full" src={imgImage25} />
      </div>
      <div className="absolute h-[301px] left-[1181px] rounded-[137px] top-[10890px] w-[401px]" data-name="image 22">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[137px] size-full" src={imgImage26} />
      </div>
      <div className="absolute h-[739px] left-[396px] rounded-[198px] top-[10302px] w-[986px]" data-name="image 21">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[198px] size-full" src={imgImage27} />
      </div>
    </div>
  );
}

function Group2() {
  return (
    <div className="absolute contents left-[322px] top-[11315px]">
      <div className="absolute h-0 left-[322px] top-[11442px] w-[1311.5px]">
        <div className="absolute inset-[-2.5px_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1311.5 5">
            <path d="M0 2.5L1311.5 2.5" id="Line 4" stroke="var(--stroke-0, white)" strokeWidth="5" />
          </svg>
        </div>
      </div>
      <div className="absolute flex flex-col font-['STXingkai:Regular',sans-serif] justify-center leading-[0] left-[972.5px] not-italic text-[60.936px] text-black text-center text-nowrap top-[11348px] translate-x-[-50%] translate-y-[-50%]">
        <p className="leading-[normal]">调味清淡味，强调本味，重视调汤，风味清鲜</p>
      </div>
    </div>
  );
}

function Group3() {
  return (
    <div className="absolute contents left-[177px] top-[10302px]">
      <Group1 />
      <Group2 />
    </div>
  );
}

function Group5() {
  return (
    <div className="absolute contents left-[177px] top-[9980px]">
      <SliceText3 />
      <Group3 />
    </div>
  );
}

function Frame1() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center p-[10px] relative w-full">
          <div className="flex flex-col font-['FangSong:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#9e5a22] text-[100px] text-nowrap">
            <p className="leading-[normal]">食为天@2026</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <div className="absolute bg-[#ff774e] content-stretch flex flex-col items-start left-0 overflow-clip px-[675px] py-[88px] top-[11792px] w-[1920px]" data-name="footer">
      <Frame1 />
    </div>
  );
}

export default function Home() {
  return (
    <div className="bg-[#ffa97e] relative size-full" data-name="home">
      <HomeHeroCard />
      <Nav1 />
      <SliceText />
      <ChuamMainCards />
      <Group6 />
      <Group4 />
      <Group5 />
      <Footer />
    </div>
  );
}