/**
 * ==============================================================================
 * Copyright (c) 2026 Kishan Sah. All Rights Reserved.
 *
 * PROPRIETARY & CONFIDENTIAL NOTICE:
 * This software, source code, and associated documentation are the proprietary
 * property of Kishan Sah. Unauthorized copying, distribution, modification,
 * reproduction, or reverse engineering of this project via any medium is
 * strictly prohibited without explicit prior written permission from Kishan Sah.
 *
 * Founder & Author: Kishan Sah
 * LinkedIn: https://www.linkedin.com/in/kishan-sah-b97a73315/
 * ==============================================================================
 */

import React from "react";

export const SuccessMsg = ({ msg }) => {
  return (
    <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-2 rounded my-2 text-sm font-medium">
      {msg}
    </div>
  );
};

export const ErrorMsg = ({ msg }) => {
  return (
    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded my-2 text-sm font-medium">
      {msg}
    </div>
  );
};
