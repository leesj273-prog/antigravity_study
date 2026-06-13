/**
 * UniRoom - 대학생 맞춤 자취방 양도 및 거래 서비스
 * 프론트엔드 비즈니스 로직 및 상태 관리 (SPA 라우터, 로컬 스토리지 데이터 동기화, 채팅 시뮬레이터)
 */

// ==========================================
// 1. Mock Data / Initializer
// ==========================================
const DEFAULT_USERS = [
  { nickname: "이승준", university: "고려대학교", verified: true, password: "123" },
  { nickname: "김민지", university: "고려대학교", verified: true, password: "123" },
  { nickname: "이현진", university: "연세대학교", verified: true, password: "123" },
  { nickname: "박수현", university: "서울대학교", verified: true, password: "123" }
];

// Sample Room Images (using high-quality room interior photography from Unsplash)
const SAMPLE_ROOM_IMAGES = {
  room1_1: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80",
  room1_2: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=80",
  room2_1: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=800&q=80",
  room2_2: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80",
  room3_1: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80",
  room3_2: "https://images.unsplash.com/photo-1505693395321-883724634266?auto=format&fit=crop&w=800&q=80",
  room4_1: "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=800&q=80"
};

const DEFAULT_POSTS = [
  {
    id: "post_1",
    title: "안암역 정문 도보 3분! 방학 기간(7~8월) 아주 깔끔한 남향 원룸 단기 양도합니다",
    roomType: "원룸",
    dealType: "단기 양도",
    deposit: 100,
    rent: 45,
    location: "성북구 안암동5가 (정문 근처)",
    period: "7/1 ~ 8/31 (일정 조율 가능)",
    area: "18㎡ (약 5.5평)",
    options: ["에어컨", "세탁기", "냉장고", "침대", "책상", "전자레인지", "인터넷"],
    description: "고려대 정문에서 정말 가까운 원룸입니다! 방학 동안 본가에 가게 되어 단기 양도 구해요. 남향이라 햇빛이 엄청 잘 들고 환기도 잘 됩니다. 가전, 가구 다 풀옵션이고 깨끗하게 사용해서 상태 최상입니다. 인터넷 요금은 집세에 포함되어 있어요. 편하게 연락주세요!",
    images: [SAMPLE_ROOM_IMAGES.room1_1, SAMPLE_ROOM_IMAGES.room1_2],
    views: 84,
    owner: { nickname: "김민지", university: "고려대학교", verified: true },
    createdAt: "2026-06-11T14:30:00Z"
  },
  {
    id: "post_2",
    title: "신축급 첫 입주 오피스텔 단기 양도 (보증금 조절 가능, 즉시 입주)",
    roomType: "오피스텔",
    dealType: "전대차",
    deposit: 500,
    rent: 75,
    location: "성북구 안암동 (안암역 3번출구 2분)",
    period: "협의 후 결정 (최소 3개월)",
    area: "23㎡ (약 7평)",
    options: ["에어컨", "세탁기", "냉장고", "전자레인지", "인터넷", "엘리베이터"],
    description: "안암역 초역세권 신축 오피스텔입니다. 보안 철저하고 1층에 경비실 및 택배 보관함이 있어서 안전합니다. 건물 내 헬스장 무상 이용 가능합니다. 개인 사정상 급하게 양도하게 되어 저렴하게 올립니다. 침대는 개인 소장품이라 제외됩니다.",
    images: [SAMPLE_ROOM_IMAGES.room2_1, SAMPLE_ROOM_IMAGES.room2_2],
    views: 112,
    owner: { nickname: "이현진", university: "연세대학교", verified: true },
    createdAt: "2026-06-12T09:15:00Z"
  },
  {
    id: "post_3",
    title: "정문 근처 가성비 최고 분리형 원룸 양도해요 (재계약 승계)",
    roomType: "원룸",
    dealType: "방 완전히 빼기",
    deposit: 300,
    rent: 38,
    location: "성북구 제기동 (법대 후문 근처)",
    period: "2026년 7월 ~ 2027년 2월 (연장 가능)",
    area: "20㎡ (약 6평)",
    options: ["에어컨", "세탁기", "냉장고", "책상", "인터넷"],
    description: "주방 분리형이라 음식 냄새 차단되고 소음도 아주 적습니다. 보증금과 월세 모두 이 근방에서 가장 가성비 좋은 편입니다. 집주인 아주머니도 정말 친절하시고 터치 없으십니다. 졸업하고 바로 취업하게 되어 방 빼게 되었습니다. 입주 날짜 최대한 맞춰 드릴게요.",
    images: [SAMPLE_ROOM_IMAGES.room3_1, SAMPLE_ROOM_IMAGES.room3_2],
    views: 57,
    owner: { nickname: "박수현", university: "서울대학교", verified: true },
    createdAt: "2026-06-13T01:20:00Z"
  }
];

const DEFAULT_CHAT_ROOMS = [
  {
    id: "chat_room_1",
    postId: "post_1",
    user1: "이승준", // Buyer
    user2: "김민지", // Owner
    lastMessage: "방 실물 사진 몇 장 더 볼 수 있을까요?",
    lastTime: "2026-06-12T18:10:00Z",
    unreadUser: null
  }
];

const DEFAULT_MESSAGES = [
  { id: "msg_1", roomId: "chat_room_1", sender: "김민지", text: "안녕하세요! 양도 글 보시고 연락주셨나요?", time: "2026-06-12T18:00:00Z", image: null },
  { id: "msg_2", roomId: "chat_room_1", sender: "이승준", text: "네! 안암역이랑 얼마나 가깝나요?", time: "2026-06-12T18:02:00Z", image: null },
  { id: "msg_3", roomId: "chat_room_1", sender: "김민지", text: "정문 쪽이라 걸어서 3분 정도 걸려요. 남향이라 햇빛도 아주 잘 들어옵니다!", time: "2026-06-12T18:05:00Z", image: null },
  { id: "msg_4", roomId: "chat_room_1", sender: "이승준", text: "방 실물 사진 몇 장 더 볼 수 있을까요?", time: "2026-06-12T18:10:00Z", image: null }
];

// Chatbot mock automated responses
const BOT_RESPONSES = [
  "네, 안녕하세요! 문의해주셔서 감사합니다. 혹시 어떤 조건이 제일 중요하신가요?",
  "방은 미리 연락주시면 언제든지 직접 보러 오실 수 있어요! 편한 요일과 시간대를 말씀해 주세요.",
  "입주 시기는 조금 조율이 가능해요. 집주인 분과 상의해 드릴 수도 있습니다.",
  "네, 맞습니다! 옵션은 글에 기재된 내용 그대로 전부 포함되어 있어요.",
  "추가로 궁금한 점이 있으시거나 보러 오실 계획이 있으시면 말씀해 주세요! 😊"
];

// ==========================================
// 2. Application Core Class
// ==========================================
class UniRoomApp {
  constructor() {
    this.initDatabase();
    this.currentUser = null; // Currently logged in user
    this.currentPostId = null; // Currently viewing post in detail view
    this.currentChatRoomId = null; // Active chat room ID
    
    // Slide index for details image carousel
    this.currentSlideIndex = 0;
    
    // State of uploaded images during room creation
    this.uploadedRoomImages = [];

    // State of image attachment in chat
    this.chatAttachedImageBase64 = null;

    // Cache DOM Elements
    this.dom = {
      themeToggle: document.getElementById("theme-toggle"),
      themeIcon: document.getElementById("theme-icon"),
      logoBtn: document.getElementById("logo-btn"),
      mainNav: document.getElementById("main-nav"),
      navDashboard: document.getElementById("nav-dashboard"),
      navChat: document.getElementById("nav-chat"),
      userSimulatorWrap: document.getElementById("user-simulator-wrap"),
      simulatedUserSelect: document.getElementById("simulated-user-select"),
      userProfileHeader: document.getElementById("user-profile-header"),
      headerUserName: document.getElementById("header-user-name"),
      logoutBtn: document.getElementById("logout-btn"),
      globalUnreadBadge: document.getElementById("global-unread-badge"),

      // Views
      viewAuth: document.getElementById("view-auth"),
      viewVerify: document.getElementById("view-verify"),
      viewDashboard: document.getElementById("view-dashboard"),
      viewDetail: document.getElementById("view-detail"),
      viewRegister: document.getElementById("view-register"),
      viewChat: document.getElementById("view-chat"),

      // Auth Forms
      tabLogin: document.getElementById("tab-login"),
      tabRegister: document.getElementById("tab-register"),
      formLogin: document.getElementById("form-login"),
      formRegister: document.getElementById("form-register"),
      loginNickname: document.getElementById("login-nickname"),
      loginPassword: document.getElementById("login-password"),
      regNickname: document.getElementById("reg-nickname"),
      regPassword: document.getElementById("reg-password"),
      regUniversity: document.getElementById("reg-university"),

      // Verification
      verifyUnivDisplay: document.getElementById("verify-univ-display"),
      uploadZone: document.getElementById("upload-zone"),
      verifyFileInput: document.getElementById("verify-file-input"),
      selectedFileName: document.getElementById("selected-file-name"),
      btnVerifySubmit: document.getElementById("btn-verify-submit"),
      verifyProgressBlock: document.getElementById("verify-progress-block"),
      verifyBarFill: document.getElementById("verify-bar-fill"),
      verifyStatusText: document.getElementById("verify-status-text"),

      // Dashboard
      postsGrid: document.getElementById("posts-grid"),
      btnGoRegister: document.getElementById("btn-go-register"),
      dashboardSearchInput: document.getElementById("dashboard-search-input"),
      dashboardSortSelect: document.getElementById("dashboard-sort-select"),
      btnResetFilters: document.getElementById("btn-reset-filters"),
      filterDepositMax: document.getElementById("filter-deposit-max"),
      filterRentMax: document.getElementById("filter-rent-max"),

      // Detail
      btnBackToDashboard: document.getElementById("btn-back-to-dashboard"),
      detailSliderWrapper: document.getElementById("detail-slider-wrapper"),
      btnSliderPrev: document.getElementById("btn-slider-prev"),
      btnSliderNext: document.getElementById("btn-slider-next"),
      detailTagRoomType: document.getElementById("detail-tag-room-type"),
      detailTagDealType: document.getElementById("detail-tag-deal-type"),
      detailTitle: document.getElementById("detail-title"),
      detailPrice: document.getElementById("detail-price"),
      detailMetaLoc: document.getElementById("detail-meta-loc"),
      detailMetaPeriod: document.getElementById("detail-meta-period"),
      detailMetaArea: document.getElementById("detail-meta-area"),
      detailOptionsBox: document.getElementById("detail-options-box"),
      detailDescription: document.getElementById("detail-description"),
      detailOwnerAvatar: document.getElementById("detail-owner-avatar"),
      detailOwnerName: document.getElementById("detail-owner-name"),
      detailOwnerUniv: document.getElementById("detail-owner-univ"),
      detailViews: document.getElementById("detail-views"),
      btnDetailChat: document.getElementById("btn-detail-chat"),

      // Register Form
      formRegisterRoom: document.getElementById("form-register-room"),
      regRoomTitle: document.getElementById("reg-room-title"),
      regRoomType: document.getElementById("reg-room-type"),
      regRoomDeal: document.getElementById("reg-room-deal"),
      regRoomDeposit: document.getElementById("reg-room-deposit"),
      regRoomRent: document.getElementById("reg-room-rent"),
      regRoomLoc: document.getElementById("reg-room-loc"),
      regRoomPeriod: document.getElementById("reg-room-period"),
      regRoomArea: document.getElementById("reg-room-area"),
      roomUploadZone: document.getElementById("room-upload-zone"),
      roomFilesInput: document.getElementById("room-files-input"),
      regImagePreviews: document.getElementById("reg-image-previews"),
      regRoomDesc: document.getElementById("reg-room-desc"),
      btnCancelRegister: document.getElementById("btn-cancel-register"),

      // Chat
      chatRoomList: document.getElementById("chat-room-list"),
      chatRoomActive: document.getElementById("chat-room-active"),
      chatRoomEmpty: document.getElementById("chat-room-empty"),
      chatOpponentName: document.getElementById("chat-opponent-name"),
      chatOpponentUniv: document.getElementById("chat-opponent-univ"),
      chatDealImg: document.getElementById("chat-deal-img"),
      chatDealTitle: document.getElementById("chat-deal-title"),
      chatDealPrice: document.getElementById("chat-deal-price"),
      chatMessagesArea: document.getElementById("chat-messages-area"),
      chatImageAttach: document.getElementById("chat-image-attach"),
      chatImagePreviewBlock: document.getElementById("chat-image-preview-block"),
      chatAttachedPreviewImg: document.getElementById("chat-attached-preview-img"),
      chatAttachedPreviewFilename: document.getElementById("chat-attached-preview-filename"),
      btnChatAttachedRemove: document.getElementById("btn-chat-attached-remove"),
      chatInputMessage: document.getElementById("chat-input-message"),
      btnChatSend: document.getElementById("btn-chat-send"),
      btnChatCloseMobile: document.getElementById("btn-chat-close-mobile"),
      chatMiniDealCard: document.getElementById("chat-mini-deal-card"),
      chatContainerLayout: document.getElementById("chat-container-layout"),

      // Image Zoom
      zoomModal: document.getElementById("zoom-modal"),
      zoomModalImg: document.getElementById("zoom-modal-img"),
      btnZoomClose: document.getElementById("btn-zoom-close")
    };
  }

  // ==========================================
  // Data persistence & Storage sync
  // ==========================================
  initDatabase() {
    if (!localStorage.getItem("users")) {
      localStorage.setItem("users", JSON.stringify(DEFAULT_USERS));
    }
    if (!localStorage.getItem("posts")) {
      localStorage.setItem("posts", JSON.stringify(DEFAULT_POSTS));
    }
    if (!localStorage.getItem("chatRooms")) {
      localStorage.setItem("chatRooms", JSON.stringify(DEFAULT_CHAT_ROOMS));
    }
    if (!localStorage.getItem("messages")) {
      localStorage.setItem("messages", JSON.stringify(DEFAULT_MESSAGES));
    }
  }

  getData(key) {
    return JSON.parse(localStorage.getItem(key));
  }

  saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
  }

  // ==========================================
  // Startup & Init
  // ==========================================
  start() {
    this.registerEventListeners();
    this.checkSession();
    this.initTheme();
    lucide.createIcons();
  }

  checkSession() {
    const sessionUser = sessionStorage.getItem("currentUser");
    if (sessionUser) {
      const parsed = JSON.parse(sessionUser);
      // Reload current details from localStorage to keep state updated
      const users = this.getData("users");
      const matched = users.find(u => u.nickname === parsed.nickname);
      
      if (matched) {
        this.currentUser = matched;
        this.onLoginSuccess();
      } else {
        this.logout();
      }
    } else {
      this.switchView("view-auth");
    }
  }

  // ==========================================
  // Event Handlers Binding
  // ==========================================
  registerEventListeners() {
    // Logo & Navigation
    this.dom.logoBtn.addEventListener("click", (e) => {
      e.preventDefault();
      if (this.currentUser) {
        if (this.currentUser.verified) {
          this.switchView("view-dashboard");
        } else {
          this.switchView("view-verify");
        }
      } else {
        this.switchView("view-auth");
      }
    });

    this.dom.navDashboard.addEventListener("click", (e) => {
      e.preventDefault();
      this.switchView("view-dashboard");
    });

    this.dom.navChat.addEventListener("click", (e) => {
      e.preventDefault();
      this.switchView("view-chat");
    });

    this.dom.logoutBtn.addEventListener("click", () => this.logout());

    // Switch User Selector (Header)
    this.dom.simulatedUserSelect.addEventListener("change", (e) => {
      const selectedNickname = e.target.value;
      const users = this.getData("users");
      const matched = users.find(u => u.nickname === selectedNickname);
      if (matched) {
        this.currentUser = matched;
        sessionStorage.setItem("currentUser", JSON.stringify(matched));
        this.onLoginSuccess();
        
        // Refresh active views
        const activeSection = document.querySelector(".view-section.active");
        if (activeSection) {
          this.switchView(activeSection.id);
        }
      }
    });

    // Theme Toggle
    this.dom.themeToggle.addEventListener("click", () => this.toggleTheme());

    // Auth tabs
    this.dom.tabLogin.addEventListener("click", () => this.toggleAuthTab("login"));
    this.dom.tabRegister.addEventListener("click", () => this.toggleAuthTab("register"));

    // Auth submits
    this.dom.formLogin.addEventListener("submit", (e) => {
      e.preventDefault();
      this.handleLogin();
    });

    this.dom.formRegister.addEventListener("submit", (e) => {
      e.preventDefault();
      this.handleRegister();
    });

    // Verification Upload Zone
    this.dom.uploadZone.addEventListener("click", () => this.dom.verifyFileInput.click());
    this.dom.uploadZone.addEventListener("dragover", (e) => {
      e.preventDefault();
      this.dom.uploadZone.style.borderColor = "var(--primary-color)";
    });
    this.dom.uploadZone.addEventListener("dragleave", () => {
      this.dom.uploadZone.style.borderColor = "var(--border-color)";
    });
    this.dom.uploadZone.addEventListener("drop", (e) => {
      e.preventDefault();
      this.dom.uploadZone.style.borderColor = "var(--border-color)";
      if (e.dataTransfer.files.length > 0) {
        this.handleVerificationFile(e.dataTransfer.files[0]);
      }
    });
    this.dom.verifyFileInput.addEventListener("change", (e) => {
      if (e.target.files.length > 0) {
        this.handleVerificationFile(e.target.files[0]);
      }
    });
    this.dom.btnVerifySubmit.addEventListener("click", () => this.runVerificationSimulation());

    // Dashboard Search / Filter / Sort
    this.dom.dashboardSearchInput.addEventListener("input", () => this.renderDashboardPosts());
    this.dom.dashboardSortSelect.addEventListener("change", () => this.renderDashboardPosts());
    
    // Checkboxes in Filter Sidebar
    document.querySelectorAll("input[name='roomType']").forEach(el => {
      el.addEventListener("change", () => this.renderDashboardPosts());
    });
    document.querySelectorAll("input[name='optionFilter']").forEach(el => {
      el.addEventListener("change", () => this.renderDashboardPosts());
    });
    this.dom.filterDepositMax.addEventListener("input", () => this.renderDashboardPosts());
    this.dom.filterRentMax.addEventListener("input", () => this.renderDashboardPosts());

    this.dom.btnResetFilters.addEventListener("click", () => this.resetFilters());

    // Floating Button & Cancel button
    this.dom.btnGoRegister.addEventListener("click", () => this.switchView("view-register"));
    this.dom.btnCancelRegister.addEventListener("click", () => this.switchView("view-dashboard"));

    // Room Image Upload in Register Room Form
    this.dom.roomUploadZone.addEventListener("click", () => this.dom.roomFilesInput.click());
    this.dom.roomUploadZone.addEventListener("dragover", (e) => {
      e.preventDefault();
      this.dom.roomUploadZone.style.borderColor = "var(--primary-color)";
    });
    this.dom.roomUploadZone.addEventListener("dragleave", () => {
      this.dom.roomUploadZone.style.borderColor = "var(--border-color)";
    });
    this.dom.roomUploadZone.addEventListener("drop", (e) => {
      e.preventDefault();
      this.dom.roomUploadZone.style.borderColor = "var(--border-color)";
      this.handleRoomFilesUpload(e.dataTransfer.files);
    });
    this.dom.roomFilesInput.addEventListener("change", (e) => {
      this.handleRoomFilesUpload(e.target.files);
    });

    // Form Register Room Submit
    this.dom.formRegisterRoom.addEventListener("submit", (e) => {
      e.preventDefault();
      this.handlePostRoom();
    });

    // Detail Back Button
    this.dom.btnBackToDashboard.addEventListener("click", () => this.switchView("view-dashboard"));

    // Detail Carousel Controls
    this.dom.btnSliderPrev.addEventListener("click", () => this.slideCarousel(-1));
    this.dom.btnSliderNext.addEventListener("click", () => this.slideCarousel(1));

    // Detail Chat Button
    this.dom.btnDetailChat.addEventListener("click", () => {
      const posts = this.getData("posts");
      const matchedPost = posts.find(p => p.id === this.currentPostId);
      if (matchedPost) {
        this.startChat(matchedPost.owner.nickname, matchedPost.id);
      }
    });

    // Detail Mini card click from chat
    this.dom.chatMiniDealCard.addEventListener("click", () => {
      const chatRooms = this.getData("chatRooms");
      const matched = chatRooms.find(r => r.id === this.currentChatRoomId);
      if (matched) {
        this.openPostDetail(matched.postId);
      }
    });

    // Chat sending message
    this.dom.btnChatSend.addEventListener("click", () => this.sendChatMessage());
    this.dom.chatInputMessage.addEventListener("keypress", (e) => {
      if (e.key === "Enter") this.sendChatMessage();
    });

    // Chat attachments
    this.dom.chatImageAttach.addEventListener("change", (e) => {
      if (e.target.files.length > 0) {
        this.handleChatImageAttach(e.target.files[0]);
      }
    });
    this.dom.btnChatAttachedRemove.addEventListener("click", () => this.clearChatAttachedImage());
    
    // Chat mobile back
    this.dom.btnChatCloseMobile.addEventListener("click", () => {
      this.dom.chatContainerLayout.classList.remove("room-active");
      this.currentChatRoomId = null;
      this.renderChatRoomsList();
    });

    // Image Zoom modal close
    this.dom.zoomModal.addEventListener("click", (e) => {
      if (e.target !== this.dom.zoomModalImg) {
        this.dom.zoomModal.classList.remove("active");
      }
    });
    this.dom.btnZoomClose.addEventListener("click", () => {
      this.dom.zoomModal.classList.remove("active");
    });
  }

  // ==========================================
  // SPA Routing & View Toggle
  // ==========================================
  switchView(viewId) {
    // Hide all view sections
    document.querySelectorAll(".view-section").forEach(sec => sec.classList.remove("active"));
    
    const targetSection = document.getElementById(viewId);
    if (!targetSection) return;

    targetSection.classList.add("active");

    // UI adjustment based on logged in user status
    if (this.currentUser) {
      this.dom.userProfileHeader.style.display = "flex";
      this.dom.headerUserName.innerText = `${this.currentUser.nickname}님`;

      if (this.currentUser.verified) {
        this.dom.mainNav.style.display = "flex";
        this.dom.userSimulatorWrap.style.display = "flex";
      } else {
        this.dom.mainNav.style.display = "none";
        this.dom.userSimulatorWrap.style.display = "none";
        // Force redirect to verify page if logged in but not verified
        if (viewId !== "view-verify") {
          this.switchView("view-verify");
          return;
        }
      }
    } else {
      this.dom.userProfileHeader.style.display = "none";
      this.dom.mainNav.style.display = "none";
      this.dom.userSimulatorWrap.style.display = "none";
      if (viewId !== "view-auth") {
        this.switchView("view-auth");
        return;
      }
    }

    // View specific actions
    if (viewId === "view-dashboard") {
      this.setActiveNavLink("nav-dashboard");
      this.renderDashboardPosts();
    } else if (viewId === "view-chat") {
      this.setActiveNavLink("nav-chat");
      this.renderChatRoomsList();
      this.openChatRoom(this.currentChatRoomId); // Rerenders if a chat room was active
    } else if (viewId === "view-verify") {
      this.dom.verifyUnivDisplay.value = this.currentUser.university;
      this.resetVerificationForm();
    } else if (viewId === "view-register") {
      this.resetPostRoomForm();
    }

    // Scroll back to top on page switch
    window.scrollTo(0, 0);
    this.updateGlobalUnreadBadge();
  }

  setActiveNavLink(navId) {
    this.dom.navDashboard.classList.remove("active");
    this.dom.navChat.classList.remove("active");
    
    const activeLink = document.getElementById(navId);
    if (activeLink) activeLink.classList.add("active");
  }

  // ==========================================
  // Auth logic
  // ==========================================
  toggleAuthTab(tab) {
    if (tab === "login") {
      this.dom.tabLogin.classList.add("active");
      this.dom.tabRegister.classList.remove("active");
      this.dom.formLogin.style.display = "block";
      this.dom.formRegister.style.display = "none";
    } else {
      this.dom.tabLogin.classList.remove("active");
      this.dom.tabRegister.classList.add("active");
      this.dom.formLogin.style.display = "none";
      this.dom.formRegister.style.display = "block";
    }
  }

  handleLogin() {
    const nickname = this.dom.loginNickname.value.trim();
    const password = this.dom.loginPassword.value;

    const users = this.getData("users");
    const matched = users.find(u => u.nickname === nickname && u.password === password);

    if (matched) {
      this.currentUser = matched;
      sessionStorage.setItem("currentUser", JSON.stringify(matched));
      this.onLoginSuccess();
      
      if (matched.verified) {
        this.switchView("view-dashboard");
      } else {
        this.switchView("view-verify");
      }
    } else {
      alert("닉네임 또는 비밀번호가 일치하지 않습니다.");
    }
  }

  handleRegister() {
    const nickname = this.dom.regNickname.value.trim();
    const password = this.dom.regPassword.value;
    const university = this.dom.regUniversity.value;

    const users = this.getData("users");
    const exists = users.some(u => u.nickname === nickname);

    if (exists) {
      alert("이미 존재하는 닉네임입니다.");
      return;
    }

    const newUser = { nickname, university, verified: false, password };
    users.push(newUser);
    this.saveData("users", users);

    // Automatically log in as new user
    this.currentUser = newUser;
    sessionStorage.setItem("currentUser", JSON.stringify(newUser));
    
    this.onLoginSuccess();
    this.switchView("view-verify");
  }

  onLoginSuccess() {
    // Update user simulator dropdown list
    const users = this.getData("users");
    this.dom.simulatedUserSelect.innerHTML = "";
    
    users.forEach(user => {
      const option = document.createElement("option");
      option.value = user.nickname;
      option.textContent = `${user.nickname} (${user.university}${user.verified ? ' ✔️' : ' ❌'})`;
      if (this.currentUser && user.nickname === this.currentUser.nickname) {
        option.selected = true;
      }
      this.dom.simulatedUserSelect.appendChild(option);
    });
  }

  logout() {
    this.currentUser = null;
    sessionStorage.removeItem("currentUser");
    
    this.dom.loginNickname.value = "";
    this.dom.loginPassword.value = "";
    this.dom.regNickname.value = "";
    this.dom.regPassword.value = "";
    
    this.switchView("view-auth");
  }

  // ==========================================
  // University Verification Simulation
  // ==========================================
  handleVerificationFile(file) {
    if (!file) return;
    this.dom.selectedFileName.innerText = `선택된 파일: ${file.name}`;
    this.dom.selectedFileName.style.display = "block";
    this.dom.btnVerifySubmit.removeAttribute("disabled");
  }

  resetVerificationForm() {
    this.dom.verifyFileInput.value = "";
    this.dom.selectedFileName.innerText = "";
    this.dom.selectedFileName.style.display = "none";
    this.dom.btnVerifySubmit.setAttribute("disabled", "true");
    this.dom.verifyProgressBlock.style.display = "none";
    this.dom.verifyBarFill.style.width = "0%";
    this.dom.verifyStatusText.innerText = "";
    this.dom.btnVerifySubmit.style.display = "block";
  }

  runVerificationSimulation() {
    this.dom.btnVerifySubmit.style.display = "none";
    this.dom.verifyProgressBlock.style.display = "block";
    
    const bar = this.dom.verifyBarFill;
    const txt = this.dom.verifyStatusText;
    
    let progress = 0;
    const interval = setInterval(() => {
      progress += 4;
      bar.style.width = `${progress}%`;

      if (progress < 30) {
        txt.innerText = "📄 서류 이미지 업로드 중...";
      } else if (progress < 60) {
        txt.innerText = "🔍 인공지능 이미지 텍스트 판독 중 (OCR)...";
      } else if (progress < 85) {
        txt.innerText = "🏫 고려대학교 학적 시스템 정보 대조 중...";
      } else {
        txt.innerText = "✨ 인증 심사 완료! 환영합니다.";
      }

      if (progress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          this.approveUserVerification();
        }, 800);
      }
    }, 120);
  }

  approveUserVerification() {
    const users = this.getData("users");
    const updatedUsers = users.map(u => {
      if (u.nickname === this.currentUser.nickname) {
        u.verified = true;
      }
      return u;
    });

    this.saveData("users", updatedUsers);
    this.currentUser.verified = true;
    sessionStorage.setItem("currentUser", JSON.stringify(this.currentUser));
    
    this.onLoginSuccess();
    alert(`${this.currentUser.university} 인증이 정상적으로 완료되었습니다!`);
    this.switchView("view-dashboard");
  }

  // ==========================================
  // Dashboard & Posts Filtering
  // ==========================================
  renderDashboardPosts() {
    const posts = this.getData("posts");
    const searchVal = this.dom.dashboardSearchInput.value.toLowerCase().trim();
    const sortVal = this.dom.dashboardSortSelect.value;

    // Get checked room types
    const checkedRoomTypes = Array.from(document.querySelectorAll("input[name='roomType']:checked")).map(el => el.value);
    // Get checked amenities/options
    const checkedOptions = Array.from(document.querySelectorAll("input[name='optionFilter']:checked")).map(el => el.value);
    
    const depositMax = parseInt(this.dom.filterDepositMax.value) || 999999;
    const rentMax = parseInt(this.dom.filterRentMax.value) || 999999;

    let filtered = posts.filter(post => {
      // 1. Room Type Filter
      if (checkedRoomTypes.length > 0 && !checkedRoomTypes.includes(post.roomType)) {
        return false;
      }

      // 2. Price Filters
      if (post.deposit > depositMax || post.rent > rentMax) {
        return false;
      }

      // 3. Keyword Search
      if (searchVal) {
        const titleMatch = post.title.toLowerCase().includes(searchVal);
        const descMatch = post.description.toLowerCase().includes(searchVal);
        const locMatch = post.location.toLowerCase().includes(searchVal);
        if (!titleMatch && !descMatch && !locMatch) {
          return false;
        }
      }

      // 4. Options Filter (must have ALL checked options)
      if (checkedOptions.length > 0) {
        const hasAllOptions = checkedOptions.every(opt => post.options.includes(opt));
        if (!hasAllOptions) return false;
      }

      return true;
    });

    // Sort
    if (sortVal === "latest") {
      filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    } else if (sortVal === "price-low") {
      filtered.sort((a, b) => a.deposit - b.deposit);
    } else if (sortVal === "rent-low") {
      filtered.sort((a, b) => a.rent - b.rent);
    }

    // Render Grid
    this.dom.postsGrid.innerHTML = "";

    if (filtered.length === 0) {
      this.dom.postsGrid.innerHTML = `
        <div class="empty-state">
          <i data-lucide="search-code" class="empty-icon"></i>
          <h3>조건에 맞는 방이 없습니다.</h3>
          <p class="text-muted" style="margin-top: 0.5rem;">필터 설정을 변경하거나 다른 키워드로 검색해 보세요.</p>
        </div>
      `;
      lucide.createIcons();
      return;
    }

    filtered.forEach(post => {
      const card = document.createElement("div");
      card.className = "post-card";
      card.addEventListener("click", () => this.openPostDetail(post.id));

      const coverImg = post.images && post.images.length > 0 ? post.images[0] : SAMPLE_ROOM_IMAGES.room4_1;
      
      let optionPillsHtml = post.options.slice(0, 4).map(opt => `<span class="option-pill">${opt}</span>`).join('');
      if (post.options.length > 4) {
        optionPillsHtml += `<span class="option-pill">+${post.options.length - 4}</span>`;
      }

      card.innerHTML = `
        <div class="card-image-area">
          <img src="${coverImg}" alt="${post.title}">
          <span class="card-badge">${post.roomType} | ${post.dealType}</span>
          <span class="card-price-badge">${post.deposit}/${post.rent}</span>
        </div>
        <div class="card-body">
          <h4 class="card-title">${post.title}</h4>
          <div class="card-meta">
            <span class="meta-item"><i data-lucide="map-pin"></i> ${post.location.split(' ')[1] || post.location}</span>
            <span class="meta-item"><i data-lucide="calendar"></i> ${post.period.split(' ')[0]}</span>
          </div>
          <div class="card-options">
            ${optionPillsHtml}
          </div>
        </div>
      `;

      this.dom.postsGrid.appendChild(card);
    });

    lucide.createIcons();
  }

  resetFilters() {
    document.querySelectorAll("input[name='roomType']").forEach(el => el.checked = true);
    document.querySelectorAll("input[name='optionFilter']").forEach(el => el.checked = false);
    this.dom.filterDepositMax.value = "2000";
    this.dom.filterRentMax.value = "120";
    this.dom.dashboardSearchInput.value = "";
    this.dom.dashboardSortSelect.value = "latest";
    this.renderDashboardPosts();
  }

  // ==========================================
  // Post Details & Carousel
  // ==========================================
  openPostDetail(postId) {
    const posts = this.getData("posts");
    const matched = posts.find(p => p.id === postId);
    if (!matched) return;

    // Increment view counts
    matched.views = (matched.views || 0) + 1;
    this.saveData("posts", posts);

    this.currentPostId = postId;
    this.currentSlideIndex = 0;

    // Fill fields
    this.dom.detailTagRoomType.innerText = matched.roomType;
    this.dom.detailTagDealType.innerText = matched.dealType;
    this.dom.detailTitle.innerText = matched.title;
    this.dom.detailPrice.innerText = `보증금 ${matched.deposit} / 월세 ${matched.rent}만원`;
    this.dom.detailMetaLoc.innerText = matched.location;
    this.dom.detailMetaPeriod.innerText = matched.period;
    this.dom.detailMetaArea.innerText = matched.area;
    this.dom.detailDescription.innerText = matched.description;
    
    // Owner profiles
    this.dom.detailOwnerName.innerText = matched.owner.nickname;
    this.dom.detailOwnerUniv.innerText = `${matched.owner.university} 심리학과`; // Standard psychology dept mockup
    this.dom.detailOwnerAvatar.innerText = matched.owner.nickname.charAt(0);
    this.dom.detailViews.innerText = `${matched.views}회`;

    // Render Options list
    this.dom.detailOptionsBox.innerHTML = matched.options.map(opt => `<span class="option-pill" style="font-size:0.9rem; padding: 0.4rem 0.8rem; background: var(--border-color); border-radius: 8px; font-weight:600;"><i data-lucide="check" style="width:14px;height:14px;display:inline-block;vertical-align:middle;margin-right:4px;"></i>${opt}</span>`).join('');

    // Carousel render
    this.dom.detailSliderWrapper.innerHTML = "";
    const images = matched.images && matched.images.length > 0 ? matched.images : [SAMPLE_ROOM_IMAGES.room4_1];
    
    images.forEach(imgSrc => {
      const img = document.createElement("img");
      img.src = imgSrc;
      img.className = "slide-img";
      img.addEventListener("click", () => this.zoomImage(imgSrc));
      this.dom.detailSliderWrapper.appendChild(img);
    });

    this.slideCarousel(0); // Set to slide 0

    // Show/hide carousel nav arrows
    if (images.length <= 1) {
      this.dom.btnSliderPrev.style.display = "none";
      this.dom.btnSliderNext.style.display = "none";
    } else {
      this.dom.btnSliderPrev.style.display = "flex";
      this.dom.btnSliderNext.style.display = "flex";
    }

    this.switchView("view-detail");
  }

  slideCarousel(direction) {
    const wrapper = this.dom.detailSliderWrapper;
    const slidesCount = wrapper.children.length;
    if (slidesCount === 0) return;

    this.currentSlideIndex = (this.currentSlideIndex + direction + slidesCount) % slidesCount;
    wrapper.style.transform = `translateX(-${this.currentSlideIndex * 100}%)`;
    wrapper.style.transition = "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)";
  }

  // ==========================================
  // Post New Room Registration
  // ==========================================
  handleRoomFilesUpload(files) {
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      if (!file.type.startsWith("image/")) continue;

      const reader = new FileReader();
      reader.onload = (e) => {
        const base64 = e.target.result;
        this.uploadedRoomImages.push(base64);
        this.renderUploadedImagesPreviews();
      };
      reader.readAsDataURL(file);
    }
  }

  renderUploadedImagesPreviews() {
    this.dom.regImagePreviews.innerHTML = "";
    this.uploadedRoomImages.forEach((imgSrc, index) => {
      const item = document.createElement("div");
      item.className = "image-preview-item";
      
      item.innerHTML = `
        <img src="${imgSrc}">
        <div class="image-preview-delete" data-index="${index}"><i data-lucide="x" style="width:14px;height:14px;"></i></div>
      `;
      
      item.querySelector(".image-preview-delete").addEventListener("click", (e) => {
        e.stopPropagation();
        const deleteIdx = parseInt(e.currentTarget.getAttribute("data-index"));
        this.uploadedRoomImages.splice(deleteIdx, 1);
        this.renderUploadedImagesPreviews();
      });

      this.dom.regImagePreviews.appendChild(item);
    });
    lucide.createIcons();
  }

  resetPostRoomForm() {
    this.dom.formRegisterRoom.reset();
    this.uploadedRoomImages = [];
    this.renderUploadedImagesPreviews();
    this.dom.roomFilesInput.value = "";
  }

  handlePostRoom() {
    const title = this.dom.regRoomTitle.value.trim();
    const roomType = this.dom.regRoomType.value;
    const dealType = this.dom.regRoomDeal.value;
    const deposit = parseInt(this.dom.regRoomDeposit.value) || 0;
    const rent = parseInt(this.dom.regRoomRent.value) || 0;
    const location = this.dom.regRoomLoc.value.trim();
    const period = this.dom.regRoomPeriod.value.trim();
    const area = this.dom.regRoomArea.value.trim();
    const description = this.dom.regRoomDesc.value.trim();

    // Get checked option array
    const checkedOptions = Array.from(document.querySelectorAll("input[name='roomOption']:checked")).map(el => el.value);

    if (this.uploadedRoomImages.length === 0) {
      alert("방 사진을 최소 1장 이상 등록해 주세요.");
      return;
    }

    const posts = this.getData("posts");
    const newPost = {
      id: `post_${Date.now()}`,
      title,
      roomType,
      dealType,
      deposit,
      rent,
      location,
      period,
      area,
      options: checkedOptions,
      description,
      images: this.uploadedRoomImages,
      views: 0,
      owner: {
        nickname: this.currentUser.nickname,
        university: this.currentUser.university,
        verified: this.currentUser.verified
      },
      createdAt: new Date().toISOString()
    };

    posts.unshift(newPost);
    this.saveData("posts", posts);
    
    alert("자취방 양도글이 성공적으로 등록되었습니다!");
    this.switchView("view-dashboard");
  }

  // ==========================================
  // Chat Room Operations
  // ==========================================
  startChat(opponentNickname, postId) {
    if (opponentNickname === this.currentUser.nickname) {
      alert("내가 올린 자취방 게시물에는 채팅을 걸 수 없습니다.");
      return;
    }

    const chatRooms = this.getData("chatRooms");
    
    // Find matching active room
    let room = chatRooms.find(r => 
      r.postId === postId && 
      ((r.user1 === this.currentUser.nickname && r.user2 === opponentNickname) ||
       (r.user1 === opponentNickname && r.user2 === this.currentUser.nickname))
    );

    if (!room) {
      room = {
        id: `chat_room_${Date.now()}`,
        postId: postId,
        user1: this.currentUser.nickname,
        user2: opponentNickname,
        lastMessage: "안녕하세요! 방 보고 문의드립니다.",
        lastTime: new Date().toISOString(),
        unreadUser: opponentNickname // Mark as unread for the receiver
      };

      chatRooms.unshift(room);
      this.saveData("chatRooms", chatRooms);

      // Create first intro message
      const messages = this.getData("messages");
      messages.push({
        id: `msg_${Date.now()}`,
        roomId: room.id,
        sender: this.currentUser.nickname,
        text: "안녕하세요! 방 보고 문의드립니다.",
        time: new Date().toISOString(),
        image: null
      });
      this.saveData("messages", messages);
    }

    this.currentChatRoomId = room.id;
    this.switchView("view-chat");
    this.dom.chatContainerLayout.classList.add("room-active");
  }

  renderChatRoomsList() {
    const chatRooms = this.getData("chatRooms");
    const posts = this.getData("posts");
    this.dom.chatRoomList.innerHTML = "";

    // Find chatrooms that belong to the current user
    const myRooms = chatRooms.filter(r => r.user1 === this.currentUser.nickname || r.user2 === this.currentUser.nickname);

    if (myRooms.length === 0) {
      this.dom.chatRoomList.innerHTML = `<p style="padding:2rem; text-align:center; color:var(--text-muted); font-size:0.9rem;">참여 중인 채팅방이 없습니다.</p>`;
      return;
    }

    // Sort by last message time
    myRooms.sort((a, b) => new Date(b.lastTime) - new Date(a.lastTime));

    myRooms.forEach(room => {
      const opponentName = room.user1 === this.currentUser.nickname ? room.user2 : room.user1;
      const associatedPost = posts.find(p => p.id === room.postId);
      const postTitle = associatedPost ? associatedPost.title : "알 수 없는 게시물";
      const postThumb = associatedPost && associatedPost.images.length > 0 ? associatedPost.images[0] : SAMPLE_ROOM_IMAGES.room4_1;
      
      const isActive = room.id === this.currentChatRoomId;
      const isUnread = room.unreadUser === this.currentUser.nickname;
      const timeStr = this.formatChatTime(room.lastTime);

      const roomDiv = document.createElement("div");
      roomDiv.className = `chat-room-item ${isActive ? 'active' : ''}`;
      
      roomDiv.innerHTML = `
        <img src="${postThumb}" class="room-thumb" alt="방 썸네일">
        <div class="room-details">
          <div class="room-header">
            <span class="room-opponent">${opponentName}</span>
            <span class="room-time">${timeStr}</span>
          </div>
          <div class="room-header" style="margin-top: 0.15rem;">
            <span class="room-last-msg">${room.lastMessage || '대화가 시작되었습니다.'}</span>
            ${isUnread ? '<span class="room-unread"></span>' : ''}
          </div>
        </div>
      `;

      roomDiv.addEventListener("click", () => {
        this.openChatRoom(room.id);
        this.dom.chatContainerLayout.classList.add("room-active");
      });

      this.dom.chatRoomList.appendChild(roomDiv);
    });
  }

  openChatRoom(roomId) {
    if (!roomId) {
      this.dom.chatRoomActive.style.display = "none";
      this.dom.chatRoomEmpty.style.display = "flex";
      return;
    }

    const chatRooms = this.getData("chatRooms");
    const matchedRoom = chatRooms.find(r => r.id === roomId);
    if (!matchedRoom) return;

    this.currentChatRoomId = roomId;

    // Reset unread status if it was for the current user
    if (matchedRoom.unreadUser === this.currentUser.nickname) {
      matchedRoom.unreadUser = null;
      this.saveData("chatRooms", chatRooms);
      this.updateGlobalUnreadBadge();
    }

    this.dom.chatRoomActive.style.display = "flex";
    this.dom.chatRoomEmpty.style.display = "none";

    const opponentName = matchedRoom.user1 === this.currentUser.nickname ? matchedRoom.user2 : matchedRoom.user1;
    
    // Find opponent university
    const users = this.getData("users");
    const opponentUser = users.find(u => u.nickname === opponentName);
    const opponentUniv = opponentUser ? `${opponentUser.university} 대학생` : "대학생 인증회원";

    this.dom.chatOpponentName.innerText = opponentName;
    this.dom.chatOpponentUniv.innerText = opponentUniv;

    // Mini deal card info
    const posts = this.getData("posts");
    const matchedPost = posts.find(p => p.id === matchedRoom.postId);
    if (matchedPost) {
      this.dom.chatDealImg.src = matchedPost.images[0] || SAMPLE_ROOM_IMAGES.room4_1;
      this.dom.chatDealTitle.innerText = matchedPost.title;
      this.dom.chatDealPrice.innerText = `보증금 ${matchedPost.deposit}/${matchedPost.rent}`;
      this.dom.chatMiniDealCard.style.display = "flex";
    } else {
      this.dom.chatMiniDealCard.style.display = "none";
    }

    // Render messages
    this.renderChatMessages();
    this.renderChatRoomsList(); // Refresh list to clear unread bubble visually
  }

  renderChatMessages() {
    const messages = this.getData("messages");
    const roomMessages = messages.filter(m => m.roomId === this.currentChatRoomId);
    
    this.dom.chatMessagesArea.innerHTML = "";

    roomMessages.forEach(msg => {
      const isSelf = msg.sender === this.currentUser.nickname;
      const initial = msg.sender.charAt(0);
      const timeStr = this.formatMsgTime(msg.time);

      const wrapper = document.createElement("div");
      wrapper.className = `message-bubble-wrapper ${isSelf ? 'self' : 'other'}`;

      let msgBodyHtml = "";
      if (msg.text) {
        msgBodyHtml += `<div>${msg.text}</div>`;
      }
      if (msg.image) {
        msgBodyHtml += `<img src="${msg.image}" class="chat-message-photo" alt="첨부 이미지">`;
      }

      if (isSelf) {
        wrapper.innerHTML = `
          <div class="message-bubble-content">
            <div class="message-bubble">${msgBodyHtml}</div>
            <div class="message-meta">
              <span>${timeStr}</span>
            </div>
          </div>
        `;
      } else {
        wrapper.innerHTML = `
          <div class="message-avatar">${initial}</div>
          <div class="message-bubble-content">
            <span class="message-sender">${msg.sender}</span>
            <div class="message-bubble">${msgBodyHtml}</div>
            <div class="message-meta">
              <span>${timeStr}</span>
            </div>
          </div>
        `;
      }

      // Add zoom event on message images
      const imgElement = wrapper.querySelector(".chat-message-photo");
      if (imgElement) {
        imgElement.addEventListener("click", () => this.zoomImage(msg.image));
      }

      this.dom.chatMessagesArea.appendChild(wrapper);
    });

    // Auto scroll to bottom
    this.dom.chatMessagesArea.scrollTop = this.dom.chatMessagesArea.scrollHeight;
  }

  sendChatMessage() {
    const text = this.dom.chatInputMessage.value.trim();
    const image = this.chatAttachedImageBase64;

    if (!text && !image) return; // Empty send prevention

    const messages = this.getData("messages");
    const chatRooms = this.getData("chatRooms");

    const newMessage = {
      id: `msg_${Date.now()}`,
      roomId: this.currentChatRoomId,
      sender: this.currentUser.nickname,
      text: text,
      time: new Date().toISOString(),
      image: image
    };

    messages.push(newMessage);
    this.saveData("messages", messages);

    // Update Chatroom last message
    const matchedRoom = chatRooms.find(r => r.id === this.currentChatRoomId);
    if (matchedRoom) {
      matchedRoom.lastMessage = image ? "📷 사진을 보냈습니다." : text;
      matchedRoom.lastTime = newMessage.time;
      // Mark as unread for opponent
      const opponentName = matchedRoom.user1 === this.currentUser.nickname ? matchedRoom.user2 : matchedRoom.user1;
      matchedRoom.unreadUser = opponentName;
      
      // Move active room to top
      const idx = chatRooms.indexOf(matchedRoom);
      chatRooms.splice(idx, 1);
      chatRooms.unshift(matchedRoom);
      
      this.saveData("chatRooms", chatRooms);
    }

    // Clear inputs
    this.dom.chatInputMessage.value = "";
    this.clearChatAttachedImage();

    // Rerender messages and list
    this.renderChatMessages();
    this.renderChatRoomsList();

    // Auto Response Simulation: If the current active opponent is not real-time changing
    // We simulate an automated reply after 1.5 seconds to feel organic
    const opponent = matchedRoom.user1 === this.currentUser.nickname ? matchedRoom.user2 : matchedRoom.user1;
    this.triggerBotReplySimulation(opponent, this.currentChatRoomId);
  }

  triggerBotReplySimulation(botName, roomId) {
    // Only reply if the user doesn't switch away immediately
    setTimeout(() => {
      if (this.currentChatRoomId !== roomId) return;
      
      const chatRooms = this.getData("chatRooms");
      const matchedRoom = chatRooms.find(r => r.id === roomId);
      if (!matchedRoom) return;

      // If the user has switched simulated users to the bot, don't auto-reply
      if (this.currentUser.nickname === botName) return;

      const messages = this.getData("messages");
      const randomReply = BOT_RESPONSES[Math.floor(Math.random() * BOT_RESPONSES.length)];

      const botMessage = {
        id: `msg_${Date.now()}`,
        roomId: roomId,
        sender: botName,
        text: randomReply,
        time: new Date().toISOString(),
        image: null
      };

      messages.push(botMessage);
      this.saveData("messages", messages);

      matchedRoom.lastMessage = randomReply;
      matchedRoom.lastTime = botMessage.time;
      matchedRoom.unreadUser = this.currentUser.nickname; // Unread for current user

      // Shift room to top
      const idx = chatRooms.indexOf(matchedRoom);
      chatRooms.splice(idx, 1);
      chatRooms.unshift(matchedRoom);
      this.saveData("chatRooms", chatRooms);

      this.renderChatMessages();
      this.renderChatRoomsList();
      this.updateGlobalUnreadBadge();
    }, 1500);
  }

  // Chat attachments upload
  handleChatImageAttach(file) {
    if (!file || !file.type.startsWith("image/")) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      this.chatAttachedImageBase64 = e.target.result;
      this.dom.chatAttachedPreviewImg.src = this.chatAttachedImageBase64;
      this.dom.chatAttachedPreviewFilename.innerText = file.name;
      this.dom.chatImagePreviewBlock.style.display = "flex";
    };
    reader.readAsDataURL(file);
  }

  clearChatAttachedImage() {
    this.chatAttachedImageBase64 = null;
    this.dom.chatImageAttach.value = "";
    this.dom.chatImagePreviewBlock.style.display = "none";
    this.dom.chatAttachedPreviewImg.src = "";
  }

  // ==========================================
  // Image Viewer Modal Zoom
  // ==========================================
  zoomImage(imgSrc) {
    if (!imgSrc) return;
    this.dom.zoomModalImg.src = imgSrc;
    this.dom.zoomModal.classList.add("active");
  }

  // ==========================================
  // Helper / Utility Methods
  // ==========================================
  updateGlobalUnreadBadge() {
    if (!this.currentUser) {
      this.dom.globalUnreadBadge.style.display = "none";
      return;
    }

    const chatRooms = this.getData("chatRooms");
    const unreadCount = chatRooms.filter(r => 
      (r.user1 === this.currentUser.nickname || r.user2 === this.currentUser.nickname) && 
      r.unreadUser === this.currentUser.nickname
    ).length;

    if (unreadCount > 0) {
      this.dom.globalUnreadBadge.innerText = unreadCount;
      this.dom.globalUnreadBadge.style.display = "flex";
    } else {
      this.dom.globalUnreadBadge.style.display = "none";
    }
  }

  formatChatTime(isoString) {
    const date = new Date(isoString);
    const now = new Date();
    
    // If today
    if (date.toDateString() === now.toDateString()) {
      return date.toLocaleTimeString("ko-KR", { hour: "2-digit", minute: "2-digit", hour12: false });
    }
    
    // Otherwise
    return `${date.getMonth() + 1}/${date.getDate()}`;
  }

  formatMsgTime(isoString) {
    const date = new Date(isoString);
    return date.toLocaleTimeString("ko-KR", { hour: "2-digit", minute: "2-digit", hour12: false });
  }

  // ==========================================
  // Theme Management
  // ==========================================
  initTheme() {
    const savedTheme = localStorage.getItem("theme") || "light";
    document.documentElement.setAttribute("data-theme", savedTheme);
    this.updateThemeIcon(savedTheme);
  }

  toggleTheme() {
    const currentTheme = document.documentElement.getAttribute("data-theme");
    const nextTheme = currentTheme === "dark" ? "light" : "dark";
    
    document.documentElement.setAttribute("data-theme", nextTheme);
    localStorage.setItem("theme", nextTheme);
    this.updateThemeIcon(nextTheme);
  }

  updateThemeIcon(theme) {
    if (theme === "dark") {
      this.dom.themeIcon.setAttribute("data-lucide", "sun");
    } else {
      this.dom.themeIcon.setAttribute("data-lucide", "moon");
    }
    lucide.createIcons();
  }
}

// Instantiate and start app on page load
window.addEventListener("DOMContentLoaded", () => {
  const app = new UniRoomApp();
  app.start();
});
