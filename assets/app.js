// assets/app.js
(function ($) {
  "use strict";

  function showAlert(type, message) {
    const $box = $("#alertBox");
    $box
      .removeClass("d-none alert-success alert-danger")
      .addClass(`alert alert-${type}`)
      .attr("role", "alert")
      .html(message);
  }

  function toggleLoading(isLoading) {
    const $btn = $("#submitBtn");
    const $spinner = $btn.find(".spinner-border");
    const $text = $btn.find(".btn-text");
    if (isLoading) {
      $btn.attr("disabled", true);
      $spinner.removeClass("d-none");
      $text.text("Mengirim...");
    } else {
      $btn.attr("disabled", false);
      $spinner.addClass("d-none");
      $text.text("Kirim");
    }
  }

  // Validasi sederhana (Bootstrap + constraint validation API)
  function validateForm($form) {
    // reset alert
    $("#alertBox").addClass("d-none").removeClass("alert alert-success alert-danger").empty();

    // Bootstrap style
    $form.addClass("was-validated");
    return $form[0].checkValidity();
  }

  $(document).on("submit", "#contactForm", function (e) {
    e.preventDefault(); // ← cegah submit standar (biar tidak GET/ubah URL)
    const $form = $(this);

    if (!validateForm($form)) {
      return;
    }

    const actionUrl = $form.attr("action") || "server/submit.php";
    const formData = $form.serialize(); // x-www-form-urlencoded (POST)

    toggleLoading(true);

    $.ajax({
      url: actionUrl,
      type: "POST",          // pastikan POST
      data: formData,        // kirim form fields
      dataType: "json",      // ekspektasi respon JSON dari server
      cache: false,
      success: function (res) {
        if (res && res.success) {
          showAlert("success", res.message || "Berhasil mengirim pesan.");
          // optional: reset form
          $form[0].reset();
          $form.removeClass("was-validated");
        } else {
          showAlert("danger", (res && res.message) ? res.message : "Terjadi kesalahan di server.");
        }
      },
      error: function (xhr) {
        const msg = xhr.responseJSON?.message || `Gagal mengirim. Kode: ${xhr.status}`;
        showAlert("danger", msg);
      },
      complete: function () {
        toggleLoading(false);
      }
    });
  });

})(jQuery);
