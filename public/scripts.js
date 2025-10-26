$('#menuButton').click(function() {
    $('#menuDropdown').toggleClass('hidden');
});

function accordionData() {
    return {
        openAccordion: null,
        openSubAccordion: null,
        toggleAccordion(e) {
            const previouslyOpenAccordion = this.openAccordion;
            this.openAccordion = (this.openAccordion === e) ? null : e;
            this.openSubAccordion = null;
        },
    };
}

// Toggle the visibility of finished rows when clicking "Hide the finished ones" or "Show all including the finished ones"
const toggleBtn = document.getElementById("toggleCompleted");
const showAllBtn = document.getElementById("showAllCompleted");
if (toggleBtn && showAllBtn) {
    toggleBtn.addEventListener("click", function () { toggleFinishedRows(true); });
    showAllBtn.addEventListener("click", function () { toggleFinishedRows(false); });
}

function toggleFinishedRows(hide) {
    const finishedRows = document.querySelectorAll("div .line-through");

    finishedRows.forEach(row => {
        if (hide) {
            row.closest("div").classList.add("hidden");
        } else {
            row.closest("div").classList.remove("hidden");
        }
    });

    if (toggleBtn) toggleBtn.classList.toggle("hidden", hide);
    if (showAllBtn) showAllBtn.classList.toggle("hidden", !hide);
}

function checkProgressBar() {
  const progressBars = document.querySelectorAll('.progress-bar');

  progressBars.forEach(bar => {
    const valueNow = parseInt(bar.getAttribute('aria-valuenow'));
    if (valueNow === 0) {
      if (!bar.classList.contains('empty')) {
        bar.classList.add('empty');
      }
    } else {
      bar.classList.remove('empty');
    }
  });
}

window.onload = checkProgressBar;

document.addEventListener('DOMContentLoaded', function () {
  // Initialize tooltips for info icons (only those with data-tippy-content)
  if (typeof tippy !== 'undefined') {
    tippy('.info-icon[data-tippy-content]', {
      content: (reference) => reference.getAttribute('data-tippy-content') || 'Info',
      placement: 'top',
      arrow: true,
      theme: 'light',
      allowHTML: true,
      trigger: 'mouseenter focus',
      offset: [0, 8]
    });
  }

  // Initialize daterangepicker identical to shop_analytics
  if (typeof $ !== 'undefined' && typeof moment !== 'undefined' && $.fn && $.fn.daterangepicker) {
    var $btn = $('#reportrange');
    if ($btn.length) {
      var start = moment();
      var end = moment();
      var label = 'All time';
      var allTimeStart = '01/01/2018';

      function cb(start, end, label) {
        var lower = (label || '').toLowerCase();
        if (!lower.includes('custom')) {
          $('#reportrange span').html('Date range: ' + label);
        } else {
          $('#reportrange span').html('Date range: ' + start.format('DD/MM/YYYY') + ' - ' + end.format('DD/MM/YYYY'));
        }
      }

      function toggleArrow($el, open) {
        if ($el && $el.length) {
          if (open) $el.addClass('rotate'); else $el.removeClass('rotate');
        }
      }

      // Toggle: if picker is open, a click on the button closes it
      $btn.on('click.drp-toggle', function(e){
        var drp = $btn.data('daterangepicker');
        if (drp && drp.isShowing) {
          e.preventDefault();
          e.stopImmediatePropagation();
          drp.hide();
        }
      });

      $btn.daterangepicker({
        startDate: allTimeStart,
        endDate: moment(),
        parentEl: '#dateparent',
        locale: {
          format: 'DD/MM/YYYY',
          cancelLabel: 'Reset'
        },
        autoApply: false,
        ranges: {
          'All time': [allTimeStart, moment()],
          'Today': [moment(), moment()],
          'Yesterday': [moment().subtract(0, 'days'), moment().subtract(1, 'days')],
          'This week': [moment().subtract(6, 'days'), moment()],
          'This month': [moment().startOf('month'), moment().endOf('month')],
          'Last month': [moment().subtract(1, 'month').startOf('month'), moment().subtract(1, 'month').endOf('month')],
          'Last 3 month': [moment().subtract(2, 'months').startOf('month'), moment().endOf('month')],
          'This year': [moment().startOf('year'), moment().endOf('year')],
          'Last year': [moment().subtract(1, 'year').startOf('year'), moment().subtract(1, 'year').endOf('year')]
        }
      }, cb);

      // Outside-click closing
      var drp = $btn.data('daterangepicker');
      if (drp) {
        $(document).on('mousedown.drpOutside touchstart.drpOutside', function(e){
          if (!drp.isShowing) return;
          var $t = $(e.target);
          var insidePicker = $t.closest(drp.container).length > 0;
          var insideButton = $t.closest('#reportrange').length > 0;
          if (!insidePicker && !insideButton) {
            drp.hide();
          }
        });
      }

      // Arrow rotation on open/close + prefill numeric inputs on open
      $('#reportrange').on('show.daterangepicker', function (ev, picker) {
        toggleArrow($('#dateparent .arrow-icon'), true);
        // Prefill numeric inputs with current start/end after picker renders
        setTimeout(function(){
          var drp = $('#reportrange').data('daterangepicker');
          if (!drp) return;
          var s = drp.startDate; var e = drp.endDate;
          var $root = $('.daterange-custom-input');
          if (!$root.length) return;
          var curYear = moment().format('YYYY');
          $root.find('#start-day, #end-day').attr({min:1, max:31, step:1, inputmode:'numeric'});
          $root.find('#start-month, #end-month').attr({min:1, max:12, step:1, inputmode:'numeric'});
          $root.find('#start-year, #end-year').attr({min:1900, max:curYear, step:1, inputmode:'numeric'});
          function pad2(n){ n = parseInt(n,10); if(isNaN(n)) return ''; return String(n).padStart(2,'0'); }
          function pad4(n){ n = parseInt(n,10); if(isNaN(n)) return ''; return String(n).padStart(4,'0'); }
          $root.find('#start-day').val(pad2(s.format('DD')));
          $root.find('#start-month').val(pad2(s.format('MM')));
          $root.find('#start-year').val(pad4(s.format('YYYY')));
          $root.find('#end-day').val(pad2(e.format('DD')));
          $root.find('#end-month').val(pad2(e.format('MM')));
          $root.find('#end-year').val(pad4(e.format('YYYY')));
        }, 0);
      });
      $('#reportrange').on('hide.daterangepicker', function () {
        toggleArrow($('#dateparent .arrow-icon'), false)
      });

      cb(start, end, label);

      // Reset reopens dropdown like shop_analytics
      $('#reportrange').on('cancel.daterangepicker', function (ev, picker) {
        picker.show();
      });

      // Prepend custom numeric inputs to drp-buttons
      var customInput = '<div class="d-flex justify-content-end align-items-center pl-2 pb-2 daterange-custom-input">\n        <div class="d-flex align-items-center">\n            <input type="number" id="start-day">\n            <span>/</span>\n            <input type="number" id="start-month">\n            <span>/</span>\n            <input type="number" id="start-year">\n        </div>\n        <span>-</span>\n        <div class="d-flex align-items-center">\n            <input type="number" id="end-day">\n            <span>/</span>\n            <input type="number" id="end-month">\n            <span>/</span>\n            <input type="number" id="end-year">\n        </div>\n    </div>';

      $('.drp-buttons').prepend(customInput);

      $('.daterange-custom-input input').on('change input', function () {
        function pad(v, len){ if(v==null||v==='') return ''; var n = parseInt(v,10); if(isNaN(n)) return ''; return String(n).padStart(len,'0'); }
        var startDay = pad($('.daterange-custom-input #start-day').val(),2);
        var startMonth = pad($('.daterange-custom-input #start-month').val(),2);
        var startYear = pad($('.daterange-custom-input #start-year').val(),4);
        var endDay = pad($('.daterange-custom-input #end-day').val(),2);
        var endMonth = pad($('.daterange-custom-input #end-month').val(),2);
        var endYear = pad($('.daterange-custom-input #end-year').val(),4);
        var startDateStr = startDay + '/' + startMonth + '/' + startYear;
        var endDateStr = endDay + '/' + endMonth + '/' + endYear;
        var drp = $('#reportrange').data('daterangepicker');
        if (!drp) return;
        try {
          drp.setStartDate(startDateStr);
          drp.setEndDate(endDateStr);
          drp.updateView();
          cb(moment(drp.startDate), moment(drp.endDate), 'custom');
        } catch (e) { /* ignore invalid */ }
      });
    }
  }

  // Existing charts setup
  if (typeof Chart !== 'undefined') {
    var sales = {
      ctx: document.getElementById('salesChart'),
      labels: ['1 January 2022', '2 January 2023', '3 January 2023', '4 January 2023', '5 January 2023', '6 January 2023', '6 January 2023'],
      data: [2, 4, 6, 3, 8, 10, 1],
      label: 'Sales'
    };

    var transactions = {
      ctx: document.getElementById('transactionsChart'),
      labels: ['1 January 2023', '2 January 2023', '3 January 2023', '4 January 2023', '5 January 2023', '6 January 2023'],
      data: [12, 19, 3, 5, 2, 3],
      label: 'Transactions'
    };

    var chartOptions = {
      responsive: true,
      maintainAspectRatio: false,
      hover: { mode: 'nearest', intersect: false },
      legend: { display: false },
      tooltips: {
        mode: 'x-axis',
        displayColors: false,
        filter: function (tooltipItem) { return !!tooltipItem.xLabel; }
      },
      display: false,
      layout: { padding: { top: 10, bottom: 22 } },
      scales: {
        xAxes: [{ ticks: { display: false, position: 'bottom' }, drawBorder: false, gridLines: { display: false, tickMarkLength: 0, position: 'bottom' }, scaleOverride: true }],
        yAxes: [{ ticks: { display: false, maxTicksLimit: 3, beginAtZero: true, position: 'bottom' }, gridLines: { drawBorder: false, borderDash: [15, 8], zeroLineColor: 'rgba(0, 0, 0, 0.1)', zeroLineBorderDash: [15, 8], tickMarkLength: 0, position: 'bottom', color: 'rgba(0, 0, 0, 0.1)' }, scaleOverride: true }]
      }
    };

    [sales, transactions].forEach(function (chartDef) {
      if (!chartDef.ctx) return;
      var gradient = chartDef.ctx.getContext('2d').createLinearGradient(0, 0, 0, 150);
      gradient.addColorStop(0, 'rgba(0, 0, 0, 0.06)');
      gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');

      new Chart(chartDef.ctx, {
        type: 'line',
        data: {
          labels: chartDef.labels,
          datasets: [{ data: chartDef.data, borderWidth: 3, fill: true, label: chartDef.label, borderColor: 'rgb(0, 0, 0)', tension: 0.5, pointRadius: 0.01, backgroundColor: gradient }]
        },
        options: chartOptions
      });
    });
  }
});
