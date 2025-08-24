import React, { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { MODULES_TITLE } from "../../constants/module.constant";
import { useStore } from "../../contexts/providers/StoreContext";
import { getSubdomain, removeAuthenticationToken, removeFirebaseToken } from "../../utils/authentication.util";
import Dropdown from "./Dropdown";
import api from "@/api/api";
import { AUTHENTICATION_URL, SUPER_ADMIN_URL, SUB_DOMAIN_SCHOOL_URL } from "@/api/routesConfig";
import USER_TYPE from "@/constants/user.constant";
import { switchTheme } from "@/utils/theme.util";
import Cookie from "@/utils/cookies.util";
import InfiniteScroll from "react-infinite-scroll-component";

const Header = ({ setIsSideNavShow, isSideNavShow, isResponsive }) => {
  const navigate = useNavigate();
  const { store } = useStore();
  const [schoolDetails, setSchoolDetails] = useState(null);
  const userRoleId = store?.user?.user_role_id;
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 15,
    hasMore: true,
  });

  const [notificationIds, setNotificationIds] = useState({
    selectAll: false,
    ids: []
  })
  const [topMenu, setTopMenu] = useState(MODULES_TITLE[store.user.userType]);
  const [notificationList, setNotificationList] = useState([])
  const [isDarkMode, setIsDarkMode] = useState(false);

  const structureUserRights = async () => {
    let accessibleModules = store.user.accessibleModules;
    let rightsModule = topMenu.filter((menu) =>
      accessibleModules.some((e) => e.name === menu.module)
    );
    // setTopMenu(rightsModule);
  };

  useEffect(() => {
    if (store.user.userType === USER_TYPE.SCHOOL_USER) {
      structureUserRights();
      fetchSchoolDetails();
    }
  }, []);

  const handleLogout = async (event) => {
    try {
      if (event) {
        event.preventDefault();
        event.stopPropagation();
      }
      let subdomain = getSubdomain();

      const result = await api.post(AUTHENTICATION_URL, "/logout", { subdomain });

    } catch (error) {
      console.error(error);
    } finally {
      removeFirebaseToken();
      removeAuthenticationToken();
      window.location.href = "/";
    }
  };

  const toggleSideNav = () => {
    setIsSideNavShow(prev => {
      Cookie.save('sidenav', !prev);
      return !prev
    })
  }
  const getNotification = async (isScroll = false) => {
    try {
      if (!isScroll) {
        setNotificationIds({
          selectAll: false,
          ids: []
        });
      }

      const currentPage = isScroll ? pagination.page : 1;

      if (store.user.userType === USER_TYPE.SUPER_ADMIN) {
        const { success, data } = await api.get(SUPER_ADMIN_URL, 'notification', {
          limit: pagination.limit,
          page: currentPage
        });

        if (success && data) {
          const notifications = data.list || [];
          const totalCount = data.count || 0;

          if (notificationIds.selectAll && isScroll) {
            setNotificationIds((prev) => ({
              ...prev,
              ids: [...prev.ids, ...notifications.map((item) => item.id)]
            }));
          }

          setNotificationList((prev) =>
            isScroll ? [...prev, ...notifications] : notifications
          );

          setPagination((prev) => ({
            ...prev,
            page: currentPage + 1,
            hasMore: currentPage < Math.ceil(totalCount / prev.limit) && notifications.length > 0
          }));
        }
      }
    } catch (error) {
      console.error('Error fetching notifications:', error);
      // Optionally set error state
    }
  };

  const handleChecked = (id, selectAll = false) => {
    setNotificationIds(prev => {
      if (selectAll) {
        return {
          selectAll: !prev.selectAll,
          ids: !prev.selectAll ? notificationList.map(notification => notification.id) : []
        };
      }

      const newIds = prev.ids.includes(id)
        ? prev.ids.filter(oldId => oldId !== id)
        : [...prev.ids, id];

      if (newIds.length === notificationList.length) {
        return {
          selectAll: true,
          ids: notificationList.map(notification => notification.id)
        };
      }

      return {
        selectAll: false,
        ids: newIds
      };
    });
  };

  const fetchSchoolDetails = async () => {
    try {
      // Fetch all data in parallel
      const schoolRes = await api.get(SUB_DOMAIN_SCHOOL_URL, '/admin/getSchoolDetails');

      setSchoolDetails(schoolRes?.data?.data || null);

    } catch (error) {
      console.error('Error fetching school data:', error);
    }
  };

  const handleDeleteNotification = async () => {
    try {
      let { success } = await api.delete(SUPER_ADMIN_URL, 'delete-notification', {
        body: {
          ...notificationIds
        }
      })
      if (success) {
        setNotificationList(prev => prev.filter(notification => !notificationIds.ids.includes(notification.id)))
      }
    } catch (error) {
      console.log(error);

    }
  }

  const toggleTheme = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    switchTheme(newMode ? "DARK" : "LIGHT", store);
  };

  return (
    <nav className="navbar navbar-height navbar-expand-lg navbar-dark bg-dark shadow-sm">
      <div className="container-fluid d-flex justify-content-between align-items-center">
        <div className={`d-flex align-items-center justify-content-between logo-section ${isSideNavShow ? 'logo-section-width' : 'logo-section-icon'}`}>
          <Link
            to={
              store.user.userType === USER_TYPE.SCHOOL_USER
                ? store.user.redirectUrl
                : "/dashboard"
            }
            className="navbar-brand text-light"
          >
            {/* <img className="header-logo" src="/images/email-Images/logo.png" alt="Company Logo" /> */}
            <img className="header-logo" src={ schoolDetails?.s3_image_path ?`${import.meta.env.APP_VITE_BUCKET_PATH_ENV}${schoolDetails?.s3_image_path}/small?t=${Date.now()}` : '/images/email-Images/logo.png' } alt="Company Logo" />
          </Link>
          <button className="hamburger" onClick={toggleSideNav}>
            {!isSideNavShow ? <i className="ri-indent-increase"></i> : <i className="ri-indent-decrease"></i>}
          </button>
        </div>

        <div className="d-flex align-items-center">
          <div className="me-2">
            <input
              type="checkbox"
              className="checkbox"
              id="checkbox"
              checked={isDarkMode}
              onChange={toggleTheme}
            />
            <label htmlFor="checkbox" className="checkbox-label">
              <i className="fas fa-sun"></i>
              <i className="fas fa-moon"></i>
              <span className="ball"></span>
            </label>
          </div>
          {/*  */}
          <Dropdown.Container
            disabledDynamicPosition={true}
            toggle={
              <div className="dropdown-toggle p-0">
                <img
                  src="/images/notify_icon2.png"
                  className="me-3"
                  alt="Notifications"
                  style={{ width: '24px', cursor: 'pointer' }}
                  onClick={() =>
                    getNotification()
                  }
                />
              </div>
            }
          >
            <Dropdown.Item>
              <div
                className="d-flex flex-column"
                style={{
                  background: '#fff',
                  boxShadow: 'rgb(11 10 10 / 42%) 0px 0px 6px 0px',
                  top: '50px',
                  right: '50px',
                  position: 'absolute',
                  height: '370px',
                  width: '350px',
                }}
              >
                <div className="notification-header d-flex p-2 align-items-center justify-content-between border border-bottom-2">
                  <span>Notification</span>
                  <div className="d-flex">
                    <div className="d-flex">
                      <input
                        type="checkbox"
                        checked={notificationIds.selectAll}
                        onChange={() => handleChecked(0, true)}
                        id="select_all"
                      />
                      <label htmlFor="select_all" className="cursor-pointer">
                        Select All
                      </label>
                    </div>
                    {notificationIds.ids.length ? (
                      <button className="delete px-2" onClick={handleDeleteNotification}>
                        <i className="ri-delete-bin-line"></i>
                      </button>
                    ) : (
                      ''
                    )}
                  </div>
                </div>
                <div
                  id="scrollableNotificationList"
                  className="notification-body"
                  style={{ height: '100%', overflowY: 'auto' }}
                >
                  {notificationList.length ? (
                    <div className="px-3">
                      <InfiniteScroll
                        dataLength={notificationList.length}
                        hasMore={pagination.hasMore}
                        next={() => getNotification(true)}
                        scrollableTarget="scrollableNotificationList"
                      >
                        {notificationList.map((notification) => (
                          <div
                            key={notification.id}
                            className="notification-items d-flex p-2 border-1 border m-2"
                          >
                            <div className="select">
                              <input
                                type="checkbox"
                                checked={notificationIds.ids.includes(notification.id)}
                                onChange={() => handleChecked(notification.id, false)}
                              />
                            </div>
                            <div className="notification-msg px-2">
                              <NavLink to={notification.link || '#'}>
                                <span>{notification.message}</span>
                              </NavLink>
                              <div className="time">{notification.time_difference}</div>
                            </div>
                          </div>
                        ))}
                      </InfiniteScroll>
                    </div>
                  ) : (
                    <div
                      className="d-flex align-items-center justify-content-center flex-wrap"
                      style={{ height: '100%' }}
                    >
                      <span>No Notification</span>
                    </div>
                  )}
                </div>
              </div>
            </Dropdown.Item>
          </Dropdown.Container>

          <Dropdown.Container
            closeOnClick
            toggle={
              <div className="dropdown-toggle p-0">
                {store.user.logo || true ? (
                  <img
                    src={"/images/user_icon2.png"}
                    alt="User"
                    className="rounded-circle"
                    style={{ width: "32px" }}
                  />
                ) : (
                  <span className="text-light">
                    {store.user.full_name[0]} {store.user.full_name[0]}
                  </span>
                )}
              </div>
            }
          >
            <div className="profile-dropdown">
              {store.user.userType === USER_TYPE.SCHOOL_USER ? (<>
                {userRoleId !== 6 && (
                  <Dropdown.Item>
                    <NavLink to="/billing_detail">Billing</NavLink>
                  </Dropdown.Item>
                )}
                <Dropdown.Item>
                  <NavLink to={'/view_user_profile'}>View Profile</NavLink>
                </Dropdown.Item>
                <Dropdown.Item>
                  <NavLink to={'/view_contact_us'}>School Enquiry</NavLink>
                </Dropdown.Item>
              </>
              ) : (
                <Dropdown.Item>
                  <NavLink to={'/changepassword'}>Change Password</NavLink>
                </Dropdown.Item>
              )}
              <Dropdown.Item onClick={() => handleLogout()}>Log Out</Dropdown.Item>
            </div>
          </Dropdown.Container>
        </div>
      </div>
    </nav>
  );
};

export default Header;