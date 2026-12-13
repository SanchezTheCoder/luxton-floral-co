(function (root) {
  "use strict";

  const MONTH_NAMES = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December"
  ];

  const EMPTY_MONTH_LABEL = "No scheduled collections or edits";

  const RELEASES = [
    {
      id: "love-letter",
      kind: "signature",
      title: "The Love Letter",
      subtitle: "The Valentine\u2019s Collection",
      tagline: "For all the ways we say I love you.",
      preordersOpen: { month: 1, daySort: 18, label: "January 18" },
      pickupDelivery: { month: 2, daySort: 12, label: "February 12\u201314" }
    },
    {
      id: "ranunculus-edit",
      kind: "edit",
      title: "The Ranunculus Edit",
      subtitle: null,
      tagline: null,
      preordersOpen: { month: 2, daySort: 19, label: "February 19" },
      pickupDelivery: { month: 3, daySort: 12.1, label: "March 12\u201313" }
    },
    {
      id: "tulip-edit",
      kind: "edit",
      title: "The Tulip Edit",
      subtitle: null,
      tagline: null,
      preordersOpen: { month: 3, daySort: 12.2, label: "March 12" },
      pickupDelivery: { month: 4, daySort: 2, label: "April 2\u20133" }
    },
    {
      id: "all-because-of-her",
      kind: "signature",
      title: "All Because of Her",
      subtitle: "The Mother\u2019s Day Collection",
      tagline: "For the women who made us who we are.",
      preordersOpen: { month: 4, daySort: 16, label: "April 16" },
      pickupDelivery: { month: 5, daySort: 7, label: "May 7\u20138" }
    },
    {
      id: "peony-edit",
      kind: "edit",
      title: "The Peony Edit",
      subtitle: null,
      tagline: null,
      preordersOpen: { month: 5, daySort: 14, label: "May 14" },
      pickupDelivery: { month: 6, daySort: 4, label: "June 4\u20135" }
    },
    {
      id: "dahlia-edit",
      kind: "edit",
      title: "The Dahlia Edit",
      subtitle: null,
      tagline: null,
      preordersOpen: { month: 8, daySort: 20, label: "August 20" },
      pickupDelivery: { month: 9, daySort: 10, label: "September 10\u201311" }
    },
    {
      id: "winter-heirloom",
      kind: "signature",
      title: "The Winter Heirloom",
      subtitle: "The Winter Wreath Collection",
      tagline: "For the traditions we carry home.",
      preordersOpen: { month: 11, daySort: 8, label: "November 8" },
      pickupDelivery: { month: 12, daySort: 3, label: "December 3\u20134" }
    }
  ];

  function buildMonths(releases) {
    const months = MONTH_NAMES.map(function (name, index) {
      return {
        month: index + 1,
        name: name,
        emptyLabel: EMPTY_MONTH_LABEL,
        events: []
      };
    });

    releases.forEach(function (release) {
      const preorderMonth = months[release.preordersOpen.month - 1];
      if (preorderMonth) {
        preorderMonth.events.push({
          releaseId: release.id,
          kind: release.kind,
          title: release.title,
          phase: "preorder",
          milestone: "Preorders Open",
          daySort: release.preordersOpen.daySort,
          dateLabel: release.preordersOpen.label
        });
      }

      const pickupMonth = months[release.pickupDelivery.month - 1];
      if (pickupMonth) {
        pickupMonth.events.push({
          releaseId: release.id,
          kind: release.kind,
          title: release.title,
          phase: "pickup",
          milestone: "Pickup & Delivery",
          daySort: release.pickupDelivery.daySort,
          dateLabel: release.pickupDelivery.label
        });
      }
    });

    months.forEach(function (entry) {
      entry.events.sort(function (a, b) {
        return a.daySort - b.daySort;
      });
    });

    return months;
  }

  const MONTHS_2027 = buildMonths(RELEASES);

  const CALENDAR_FILTERS = [
    {
      id: "all",
      includeEmptyMonths: true,
      matches: function () {
        return true;
      },
      describe: function (eventCount) {
        return eventCount + " scheduled dates \u00b7 January to December";
      }
    },
    {
      id: "signature",
      includeEmptyMonths: false,
      matches: function (event) {
        return event.kind === "signature";
      },
      describe: function (eventCount, monthCount) {
        return eventCount + " Signature Collection dates across " + monthCount + " months";
      }
    },
    {
      id: "edit",
      includeEmptyMonths: false,
      matches: function (event) {
        return event.kind === "edit";
      },
      describe: function (eventCount, monthCount) {
        return eventCount + " Seasonal Edit dates across " + monthCount + " months";
      }
    },
    {
      id: "preorder",
      includeEmptyMonths: false,
      matches: function (event) {
        return event.phase === "preorder";
      },
      describe: function (eventCount, monthCount) {
        return eventCount + " preorder dates across " + monthCount + " months";
      }
    }
  ];

  const PROMO_JAN_1_2027 = {
    isActive: function (now, search) {
      const query =
        typeof search === "string"
          ? search
          : root && root.location && typeof root.location.search === "string"
            ? root.location.search
            : "";

      if (query) {
        const normalized = query.charAt(0) === "?" ? query.slice(1) : query;
        const params = new URLSearchParams(normalized);
        const promoValue = params.get("promo");
        if (promoValue && promoValue.toLowerCase() === "jan1") {
          return true;
        }
      }

      const currentDate = now instanceof Date ? now : new Date();
      return (
        currentDate.getFullYear() === 2027 &&
        currentDate.getMonth() === 0 &&
        currentDate.getDate() === 1
      );
    },

    nextBloomCode: function (existingCount) {
      const count =
        typeof existingCount === "number" && Number.isFinite(existingCount) && existingCount >= 0
          ? Math.floor(existingCount)
          : 0;
      return "BLOOM-" + String(count + 1).padStart(3, "0");
    },

    banner: {
      headline:
        "Today only, join our Floral List and receive an exclusive 10% off a future Signature Collection of your choosing.",
      detail:
        "No expiration date. Offer available to those who join the Floral List on January 1, 2027.",
      ctaLabel: "Join the Floral List",
      ctaHref: "#floral-list"
    },

    confirmation: {
      heading: "Thank you for being part of our beautiful beginning!",
      body: "As a little token of our appreciation, please enjoy 10% off a future Signature Collection of your choosing.",
      codeLabel: "Your exclusive code:",
      note: "Your code has no expiration date, so save it for a collection that speaks to you.",
      terms:
        "This offer is personalized, non-transferable and valid for one-time use toward any Signature Collection, excluding Seasonal Edits, custom commissions and delivery fees."
    }
  };

  const DEFAULT_CONFIRMATION = {
    heading: "You\u2019re on the list! We look forward to sharing something beautiful with you.",
    signoffGreeting: "With love,",
    signoffName: "Luxton Floral Co."
  };

  const api = {
    RELEASES: RELEASES,
    MONTHS_2027: MONTHS_2027,
    CALENDAR_FILTERS: CALENDAR_FILTERS,
    PROMO_JAN_1_2027: PROMO_JAN_1_2027,
    DEFAULT_CONFIRMATION: DEFAULT_CONFIRMATION
  };

  if (root) {
    root.LUXTON_2027 = api;
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})(typeof window !== "undefined" ? window : globalThis);
