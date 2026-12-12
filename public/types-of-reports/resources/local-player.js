/* Local stand-in for the Bravais host so this package can open on its own.
   The published course asks the parent page for the page list and for Next. */
(function () {
  var activities = [
    { id: "defaultOrganization", title: "Types of reports", parent: "", href: "", isLeaf: false, children: ["Item1", "Item2", "Item3", "Item4", "Item5", "Item6", "Item7", "Item8"], visible: true, available: true, enabled: true, tracked: true, inaccessible: false },
    { id: "Item1", title: "Types of reports available in Sage Intacct", parent: "defaultOrganization", href: "169b1f99-57fd-4b23-9eab-983a5338da4c.html", isLeaf: true, children: [], visible: true, inaccessible: false },
    { id: "Item2", title: "Types of reports", parent: "defaultOrganization", href: "9879f383-9ea5-45a2-9995-594687d71142.html", isLeaf: true, children: [], visible: true, inaccessible: false },
    { id: "Item3", title: "Reports center", parent: "defaultOrganization", href: "811f5f5d-9120-4d5a-b4c4-4e265bd63e92.html", isLeaf: true, children: [], visible: true, inaccessible: false },
    { id: "Item4", title: "What are standard reports?", parent: "defaultOrganization", href: "", isLeaf: false, children: ["Item4.1", "Item4.2"], visible: true, inaccessible: false },
    { id: "Item4.1", title: "View a standard report", parent: "Item4", href: "db63ceac-0d67-4738-823e-521e5d9b99dc.html", isLeaf: true, children: [], visible: true, inaccessible: false },
    { id: "Item4.2", title: "Available standard reports", parent: "Item4", href: "5abdb683-337a-4e90-b516-b4b4ae7caefe.html", isLeaf: true, children: [], visible: true, inaccessible: false },
    { id: "Item5", title: "Financial reports", parent: "defaultOrganization", href: "", isLeaf: false, children: ["Item5.1"], visible: true, inaccessible: false },
    { id: "Item5.1", title: "Financial reports", parent: "Item5", href: "b75e7430-2ad6-4b72-9661-77797e666764.html", isLeaf: true, children: [], visible: true, inaccessible: false },
    { id: "Item6", title: "Dashboards", parent: "defaultOrganization", href: "2f6f8cf1-c82e-4f2e-84c6-b79b77983645.html", isLeaf: true, children: [], visible: true, inaccessible: false },
    { id: "Item7", title: "What's the Custom Report Writer?", parent: "defaultOrganization", href: "162b38df-8f60-4d67-a194-035abf35ab18.html", isLeaf: true, children: [], visible: true, inaccessible: false },
    { id: "Item8", title: "Appendix", parent: "defaultOrganization", href: "", isLeaf: false, children: ["Item8.1", "Item8.2", "Item8.3", "Item8.4", "Item8.5"], visible: false, enabled: false, inaccessible: true },
    { id: "Item8.1", title: "Accounts payable standard reports", parent: "Item8", href: "b8114549-01bc-46c4-8fa3-bcc7664ab91b.html", isLeaf: true, children: [], visible: false, enabled: false, inaccessible: true },
    { id: "Item8.2", title: "Accounts Receivable standard reports", parent: "Item8", href: "4b67c583-aba1-4db2-9655-d61b66a0b6f6.html", isLeaf: true, children: [], visible: false, enabled: false, inaccessible: true },
    { id: "Item8.3", title: "Cash Management standard reports", parent: "Item8", href: "af3394c8-0349-4975-bdb2-425d0fa83ad9.html", isLeaf: true, children: [], visible: false, enabled: false, inaccessible: true },
    { id: "Item8.4", title: "Purchasing standard reports", parent: "Item8", href: "b5f10445-ff95-4b40-a514-79236c508bad.html", isLeaf: true, children: [], visible: false, enabled: false, inaccessible: true },
    { id: "Item8.5", title: "Order entry standard reports", parent: "Item8", href: "02ba3680-8a74-4869-80c3-ab1cf8cd42ff.html", isLeaf: true, children: [], visible: false, enabled: false, inaccessible: true }
  ];

  activities.forEach(function (activity) {
    activity.available = true;
    activity.tracked = activity.id !== "Item1";
    activity.active = false;
    activity.progress = false;
    activity.satisfied = "unknown";
    activity.completed = "unknown";
    activity.enabled = activity.enabled !== false;
    activity.objectives = [{ id: activity.id }];
    activity.hasQuestions = false;
    activity.bookmarkType = "Resume";
    activity.publishIndex = "1";
  });

  var currentId = "Item1";
  var extra = "{}";

  function byId(id) {
    for (var i = 0; i < activities.length; i++) {
      if (activities[i].id === id) return activities[i];
    }
    return null;
  }

  function resolve(id) {
    if (!id) return null;
    var text = String(id);
    return byId(text) || byId(text.replace(/-/g, ".")) || activities.filter(function (activity) {
      return activity.href === text || activity.href === text + ".html";
    })[0] || null;
  }

  var requested = resolve(new URLSearchParams(location.search).get("destination"));
  if (requested && requested.href) currentId = requested.id;

  function countable() {
    return activities.filter(function (activity) {
      return activity.href && !activity.inaccessible;
    });
  }

  function step(direction) {
    var pages = countable();
    var index = -1;
    for (var i = 0; i < pages.length; i++) {
      if (pages[i].id === currentId) index = i;
    }
    return pages[index + direction] || null;
  }

  function show(id) {
    var activity = resolve(id) || byId("Item1");
    currentId = activity.id;
    activities.forEach(function (item) { item.active = item.id === currentId; });
    var player = window.PlayerInterface;
    if (!player) return;
    if (player.urlChanged) player.urlChanged(activity.href, activity.id);
    if (player.updateControls) {
      player.updateControls({
        origin: "LocalPlayer",
        next: { enabled: !!step(1), visible: true },
        previous: { enabled: !!step(-1), visible: true }
      });
    }
  }

  window.Internal_API = {
    Initialize: function () { return "true"; },
    Terminate: function () { return "true"; },
    GetValue: function () { return ""; },
    SetValue: function () { return "true"; },
    Commit: function () { return "true"; },
    GetLastError: function () { return "0"; },
    GetErrorString: function () { return ""; },
    GetDiagnostic: function () { return ""; }
  };

  window.Integration = {
    isDeploy: function () { return true; },
    isCourseCompleted: function () { return false; },
    isLRSavailable: function () { return false; },
    wasReportingCommunicationEstablished: function () { return false; },
    isNoLms: function () { return true; },
    isAnonymous: function () { return true; },
    wasCompletedStatusSaved: function () { return false; },
    storeAdditionalData: function (data) { extra = data || "{}"; },
    retrieveAdditionalData: function () { return extra; },
    init: function () {
      if (window.PlayerInterface && window.PlayerInterface.triggerPlayerStart) window.PlayerInterface.triggerPlayerStart();
      show(currentId);
    },
    next: function () { var activity = step(1); if (activity) show(activity.id); },
    previous: function () { var activity = step(-1); if (activity) show(activity.id); },
    choice: function (id) { show(id); },
    retake: function () { show("Item1"); },
    resetChoiceBranch: function () {},
    exit: function () {},
    getRootActivity: function () { return byId("defaultOrganization"); },
    getActivityById: function (id) { return resolve(id); },
    getCurrentActivity: function () { return byId(currentId); },
    getActivities: function () { return activities; },
    getContainerPagesCount: function () {
      var current = byId(currentId);
      return activities.filter(function (activity) {
        return activity.parent === current.parent && activity.href && !activity.inaccessible;
      }).length;
    },
    getCurrentPageNumberInContainer: function () {
      var current = byId(currentId);
      var siblings = activities.filter(function (activity) {
        return activity.parent === current.parent && activity.href && !activity.inaccessible;
      });
      for (var i = 0; i < siblings.length; i++) if (siblings[i].id === currentId) return i + 1;
      return 1;
    },
    getPageIndexInCourse: function () {
      var pages = countable();
      for (var i = 0; i < pages.length; i++) if (pages[i].id === currentId) return i + 1;
      return 1;
    },
    getNextPageId: function () { var activity = step(1); return activity ? activity.id : null; },
    getPreviousPageId: function () { var activity = step(-1); return activity ? activity.id : null; },
    getFollowingPageId: function () { var activity = step(1); return activity ? activity.id : null; },
    getPrecedingPageId: function () { var activity = step(-1); return activity ? activity.id : null; },
    hasQuestions: function () { return false; },
    isAssessment: function () { return false; },
    isAnyAssessment: function () { return false; },
    hasSubassessments: function () { return false; },
    isAssessmentSubmitted: function () { return false; },
    isSubmitAllMode: function () { return false; },
    isSubmitAllStatusSaved: function () { return false; },
    saveSubmitAllStatus: function () {},
    getBookmarkType: function () { return "Resume"; },
    exitContainer: function () {},
    getSystemTime: function () { return Date.now(); },
    isProctored: function () { return false; },
    isProctorAuthenticated: function () { return false; },
    getInteractionsData: function () { return []; },
    collectScorecardData: function () { return {}; },
    contentOpened: function () {},
    assessmentStarted: function () {},
    assessmentEnded: function () {},
    mediaPlayed: function () {},
    questionAnswered: function () {},
    submitAllQuestions: function () {},
    choiceBranchSelected: function () {},
    choiceBranchDiscarded: function () {},
    sendCustomStatement: function () {},
    findScorecard: function () { return null; },
    isScorecard: function () { return false; },
    setCourseExit: function () {},
    contentUrlChanged: function () {},
    checkLMSState: function () {},
    playerExit: function () {},
    closeCourse: function () {},
    getCustomParameters: function () { return {}; }
  };
})();
