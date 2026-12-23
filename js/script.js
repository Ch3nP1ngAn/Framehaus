
/* ============================================== */
/* 邮件订阅功能 Email Subscription */
/* 提交后显示成功提示 */
/* 目前不会真正发送或保存邮件 */
/* ============================================== */

const subscribeForm = document.getElementById("subscribeForm");

if (subscribeForm) {

    subscribeForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const emailInput = document.getElementById("emailInput");

        alert("Thank you for subscribing!");

        emailInput.value = "";

    });

}


/* ====================================== */
/* BOOK YOUR SLOT 日历功能 */
/* ====================================== */

const calendarDays = document.getElementById("calendarDays");

if (calendarDays) {

    // 获取日历需要的 HTML 元素
    const monthYear = document.getElementById("monthYear");
    const prevMonth = document.getElementById("prevMonth");
    const nextMonth = document.getElementById("nextMonth");

    const selectedDateText = document.getElementById("selectedDate");
    const selectedTimeText = document.getElementById("selectedTime");

    const continueBooking = document.getElementById("continueBooking");
    const serviceSelect = document.getElementById("serviceSelect");

    // 当前日期
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let currentMonth = new Date(
        today.getFullYear(),
        today.getMonth(),
        1
    );

    let selectedDate = null;
    let selectedTime = null;


    // 生成日历
    function generateCalendar() {

        calendarDays.innerHTML = "";

        const year = currentMonth.getFullYear();
        const month = currentMonth.getMonth();

        monthYear.textContent = currentMonth.toLocaleDateString(
            "en-US",
            {
                month: "long",
                year: "numeric"
            }
        );

        const firstDay = new Date(year, month, 1).getDay();

        const totalDays = new Date(
            year,
            month + 1,
            0
        ).getDate();

        // 空白日期
        for (let i = 0; i < firstDay; i++) {

            const empty = document.createElement("span");

            calendarDays.appendChild(empty);

        }

        // 生成每一天
        for (let day = 1; day <= totalDays; day++) {

            const dateButton = document.createElement("button");

            dateButton.type = "button";
            dateButton.textContent = day;

            const date = new Date(year, month, day);

            // 禁止选择过去的日期
            if (date < today) {

                dateButton.disabled = true;

            }

            // 标记已选择日期
            if (
                selectedDate &&
                selectedDate.getTime() === date.getTime()
            ) {

                dateButton.classList.add("active");

            }

            // 点击选择日期
            dateButton.addEventListener("click", function () {

                selectedDate = date;

                selectedDateText.textContent =
                    date.toLocaleDateString("en-GB");

                generateCalendar();

                updateBookingButton();

            });

            calendarDays.appendChild(dateButton);

        }

    }


    // 上一个月份
    prevMonth.addEventListener("click", function () {

        const previous = new Date(
            currentMonth.getFullYear(),
            currentMonth.getMonth() - 1,
            1
        );

        if (
            previous.getFullYear() > today.getFullYear() ||
            (
                previous.getFullYear() === today.getFullYear() &&
                previous.getMonth() >= today.getMonth()
            )
        ) {

            currentMonth = previous;
            generateCalendar();

        }

    });


    // 下一个月份
    nextMonth.addEventListener("click", function () {

        currentMonth.setMonth(currentMonth.getMonth() + 1);

        generateCalendar();

    });


    // 选择时间
    const bookingTime = document.getElementById("bookingTime");

    // 当顾客选择时间
    bookingTime.addEventListener("change", function () {

        selectedTime = bookingTime.value;

        if (selectedTime) {

            // 将 24 小时格式转换成 AM / PM
            const [hours, minutes] = selectedTime.split(":");

            const date = new Date();

            date.setHours(Number(hours), Number(minutes));

            selectedTimeText.textContent =
                date.toLocaleTimeString("en-US", {
                    hour: "numeric",
                    minute: "2-digit",
                    hour12: true
                });

        } else {

            selectedTimeText.textContent = "Not selected";

        }

        updateBookingButton();

    });



    // 检查日期和时间是否都已选择
    function updateBookingButton() {

        continueBooking.disabled = !(
            selectedDate && selectedTime
        );

    }


    // 前往 Booking Details 页面
    continueBooking.addEventListener("click", function () {

        const service = serviceSelect.value;

        const date = selectedDate.toISOString().split("T")[0];

        const time = selectedTime;

        const bookingURL =
            "booking-details.html?service=" + encodeURIComponent(service) +
            "&date=" + encodeURIComponent(date) +
            "&time=" + encodeURIComponent(time);

        window.location.href = bookingURL;

    });


    // 第一次打开时生成日历
    generateCalendar();

}
