const checkboxes = [...document.querySelectorAll('[data-module-points]')];
const totalEl = document.getElementById('calc-total-points');
const modulesEl = document.getElementById('calc-selected-list');
const hintEl = document.getElementById('calc-hint');

function updatePointsCalculator() {
  if (!totalEl || !modulesEl || !hintEl) return;

  const selected = checkboxes.filter((box) => box.checked);
  const sum = selected.reduce((acc, box) => acc + Number(box.dataset.modulePoints || 0), 0);
  const names = selected.map((box) => box.dataset.moduleLabel);
  const ids = new Set(selected.map((box) => box.value));

  totalEl.textContent = String(sum);
  modulesEl.textContent = names.length ? names.join(' + ') : '未选择任何单模块';

  let hint = '按需单选可在应用内「积分与资源包 -> 单独工具选配」直接扫码核验。';
  if (sum === 0) {
    hint = '若你已有离线工具包或自行配置环境，可直接在客户端导入，0 积分免费使用。';
  } else if (ids.has('x86_vcs') && ids.has('x86_verdi') && selected.length === 2) {
    hint = '提示：x86 VCS (20) + x86 Verdi (20) = 40 积分，直接选择「Lite 档」仅需 30 积分更省！';
  } else if (sum >= 120) {
    hint = '提示：当前组合达到或超过 120 积分，直接选择「Max 全量档」(120 积分) 覆盖全部工具更划算。';
  } else if (sum >= 100 && !ids.has('ddi_suite')) {
    hint = '提示：当前接近 100 积分，可对比「Pro 档」(100 积分) 是否更符合你的验证与综合需求。';
  }
  hintEl.textContent = hint;
}

checkboxes.forEach((box) => box.addEventListener('change', updatePointsCalculator));
updatePointsCalculator();
