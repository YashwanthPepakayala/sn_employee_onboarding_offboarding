import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: 'db74b86f1363426688f3f0b0e02eaf95'
                    }
                    br_offboarding_access: {
                        table: 'sys_script'
                        id: 'a8804998d8bf446e9fd7873ced5734c3'
                    }
                    br_offboarding_assets: {
                        table: 'sys_script'
                        id: '4f6c8a677d58474091679b37a7b533b2'
                    }
                    br_offboarding_progress: {
                        table: 'sys_script'
                        id: '09ceca573b0b4879be892303f4816f27'
                    }
                    br_onboarding_notification: {
                        table: 'sys_script'
                        id: 'ca87e4bdfc2c463cb9e34ebd7c3a97de'
                    }
                    br_onboarding_progress: {
                        table: 'sys_script'
                        id: 'af99f56cfe284179848716ccbc2fe227'
                    }
                    'components/OnboardingWizard.css': {
                        table: 'sys_ux_theme_asset'
                        id: '194c570953814ce29714983029fac694'
                    }
                    'employee-lifecycle-dashboard': {
                        table: 'sys_ui_page'
                        id: '32941bb3b821464f8d58ed24f19c3ff5'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: 'a95e6eb819e44ae4af963dccb7b14c7b'
                    }
                    sample_offboarding_1: {
                        table: 'x_1595389_employee_employee_offboarding'
                        id: '88aab0ff9cc04fb79595a3b1cf56a841'
                    }
                    sample_onboarding_1: {
                        table: 'x_1595389_employee_employee_onboarding'
                        id: 'c71d03ea900f4083a42f45a07dfc508e'
                    }
                    sample_onboarding_2: {
                        table: 'x_1595389_employee_employee_onboarding'
                        id: 'd9dc3040ddde4fc69eacd817e0f325fd'
                    }
                    'src_server_business-rules_offboarding-automation_js': {
                        table: 'sys_module'
                        id: '661afac630dc4e728f045d3d8de979ae'
                    }
                    'src_server_business-rules_onboarding-automation_js': {
                        table: 'sys_module'
                        id: 'a84d3bc271054208849d3cd29ba363bb'
                    }
                    'x_1595389_employee/main': {
                        table: 'sys_ux_lib_asset'
                        id: '4c3d72e77b8c40fb8b8737d4271c4faa'
                    }
                    'x_1595389_employee/main.js.map': {
                        table: 'sys_ux_lib_asset'
                        id: '5c27a4fdc1ab4a68a98a0f9d31f56aa6'
                    }
                }
                composite: [
                    {
                        table: 'sys_choice'
                        id: '0038be8ecb6442539e9fcd5cbc903af0'
                        key: {
                            name: 'x_1595389_employee_access_request'
                            element: 'priority'
                            value: 'medium'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '01eb2033bcc34cb1ba7878924cd50c0f'
                        key: {
                            name: 'x_1595389_employee_onboarding_request'
                            element: 'status'
                            value: 'access_provisioned'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '02cc00078db44b858490b3e8cd4b3e0f'
                        key: {
                            name: 'x_1595389_employee_onboarding_request'
                            element: 'priority'
                            value: 'medium'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '031bb20947b14642a0a0cc3c8ce3a105'
                        key: {
                            name: 'x_1595389_employee_offboarding_request'
                            element: 'knowledge_transfer_completed'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '03e1cdd5730e445eba93a5e9986e52d1'
                        key: {
                            name: 'x_1595389_employee_access_request'
                            element: 'approved_by'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0456e8e43618430c9621314d1ad85f19'
                        key: {
                            name: 'x_1595389_employee_onboarding_request'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0485a66e892140e68fc4b36adad3244e'
                        key: {
                            name: 'x_1595389_employee_onboarding_request'
                            element: 'location'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '04ceedcc34c94cdf8b8e489e40dca684'
                        key: {
                            name: 'x_1595389_employee_offboarding_request'
                            element: 'status'
                            value: 'in_progress'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '05892914925544f1b55028573538fac9'
                        key: {
                            name: 'x_1595389_employee_device_request'
                            element: 'device_type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0620d970b9d743328eb0d3329ee1cb6f'
                        key: {
                            name: 'x_1595389_employee_policy_acknowledgment'
                            element: 'acknowledgment_required'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '062507d45b0943659477ed14d3d05ff7'
                        key: {
                            name: 'x_1595389_employee_device_request'
                            element: 'justification'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0640043894cd4f9ea5cccdd01e784c8c'
                        key: {
                            name: 'x_1595389_employee_offboarding_request'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '0753717869e2476ab030278127cd3b86'
                        key: {
                            name: 'x_1595389_employee_access_request'
                            element: 'access_type'
                            value: 'network_drives'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '08f345238b694fffa35221589180d048'
                        key: {
                            name: 'x_1595389_employee_offboarding_request'
                            element: 'employee'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '0a0b2ba2fa3e41e794f39072186df8b1'
                        key: {
                            name: 'x_1595389_employee_offboarding_request'
                            element: 'termination_reason'
                            value: 'termination'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0a486e910bbf47baa808fca869cdc0ac'
                        key: {
                            name: 'x_1595389_employee_onboarding_request'
                            element: 'manager_completed'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0a6ef72f5da44893803921f938f8c912'
                        key: {
                            name: 'x_1595389_employee_onboarding_request'
                            element: 'position'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0a72abae2f5b4cd5984a6336f353dfed'
                        key: {
                            name: 'x_1595389_employee_policy_acknowledgment'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '0b154c83da0a402eb89befb9dad8aea1'
                        key: {
                            name: 'x_1595389_employee_onboarding_request'
                            element: 'employment_type'
                            value: 'contractor'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0da72ebdadc44e0894ae5648f47699b1'
                        key: {
                            name: 'x_1595389_employee_policy_acknowledgment'
                            element: 'policy_version'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '0dbc82b1b1e54a05a2bcfe0686c1280e'
                        key: {
                            name: 'x_1595389_employee_policy_acknowledgment'
                            element: 'policy_name'
                            value: 'expense'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0ed77f03cd0e475d8f5b6b558f34a218'
                        key: {
                            name: 'x_1595389_employee_offboarding_request'
                            element: 'progress_percentage'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '1135e405f2be4077b28fb51daf83a02b'
                        key: {
                            name: 'x_1595389_employee_access_request'
                            element: 'access_level'
                            value: 'full_control'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '14308b202432420db95181e96e0799f0'
                        key: {
                            name: 'x_1595389_employee_device_request'
                            element: 'requested_by'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '14cd7d50795d40ddb378e202f1fcce69'
                        key: {
                            name: 'x_1595389_employee_access_request'
                            element: 'priority'
                            value: 'low'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1577f18299cc4bfdb20a081f0d2436ad'
                        key: {
                            name: 'x_1595389_employee_device_request'
                            element: 'delivery_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '1595e895b1ac46718be72a7e175398a6'
                        key: {
                            name: 'x_1595389_employee_device_request'
                            element: 'device_type'
                            value: 'monitor'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '17705964f2474a578c934622075a691b'
                        key: {
                            name: 'x_1595389_employee_onboarding_request'
                            element: 'department'
                            value: 'sales'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '1789446a8be04f7b8e1d2867dd6b2e84'
                        key: {
                            name: 'x_1595389_employee_offboarding_request'
                            element: 'termination_reason'
                            value: 'other'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '17c539121c90413db4e9f74932c8524c'
                        key: {
                            name: 'x_1595389_employee_access_request'
                            element: 'approved_by'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '18cb02f613534b6d87a4dc4da0e6df86'
                        key: {
                            name: 'x_1595389_employee_device_request'
                            element: 'device_type'
                            value: 'laptop'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '18f1a0bf00c442a1bb49a4bcf0d6da76'
                        key: {
                            name: 'x_1595389_employee_onboarding_request'
                            element: 'department'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '19f2360b2cf24fd484d477d460a2ebb7'
                        key: {
                            name: 'x_1595389_employee_offboarding_request'
                            element: 'status'
                            value: 'pending'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1b31c7999f854b00b845c694fa69b959'
                        key: {
                            name: 'x_1595389_employee_policy_acknowledgment'
                            element: 'acknowledgment_date'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '1b732d6533e549b994b45fd651759e67'
                        key: {
                            name: 'x_1595389_employee_device_request'
                            element: 'priority'
                            value: 'high'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1b77ff8613f04956b24303c1e0dc44a0'
                        key: {
                            name: 'x_1595389_employee_policy_acknowledgment'
                            element: 'acknowledgment_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1b91d9bccb5c42dfa4431355c26fde36'
                        key: {
                            name: 'x_1595389_employee_access_request'
                            element: 'onboarding_request'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1c70caef998e4782ab57fc34511fbdda'
                        key: {
                            name: 'x_1595389_employee_access_request'
                            element: 'expiry_date'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '1c7d1231d0a549538073c23126aa27b1'
                        key: {
                            name: 'x_1595389_employee_offboarding_request'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1d2f91d473ce48c39ec6d04be0dd304b'
                        key: {
                            name: 'x_1595389_employee_access_request'
                            element: 'priority'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '1f9ecd0a4d564084bafa178375efa6aa'
                        key: {
                            name: 'x_1595389_employee_access_request'
                            element: 'access_type'
                            value: 'database_access'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2087533df51242ebaf059c1794b026aa'
                        key: {
                            name: 'x_1595389_employee_device_request'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '20bd3e42e662434a850630edaf5c4e77'
                        key: {
                            name: 'x_1595389_employee_policy_acknowledgment'
                            element: 'policy_name'
                            value: 'information_security'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '214f6c3378a14162b106163ea1d109e9'
                        key: {
                            name: 'x_1595389_employee_policy_acknowledgment'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '21681427ac414b4c8b18d1874107fe23'
                        key: {
                            name: 'x_1595389_employee_offboarding_request'
                            element: 'position'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '22bbd45874144b26a08df64f70aa38a5'
                        key: {
                            name: 'x_1595389_employee_offboarding_request'
                            element: 'status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '239329f7fbb94e28a4629ea0083721ef'
                        key: {
                            name: 'x_1595389_employee_offboarding_request'
                            element: 'termination_reason'
                            value: 'resignation'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '23c80c4519924067bd26c44ff0cb60b3'
                        key: {
                            name: 'x_1595389_employee_offboarding_request'
                            element: 'benefits_terminated'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '249c962ee86c4af0bf0c2ed11717d08a'
                        key: {
                            name: 'x_1595389_employee_onboarding_request'
                            element: 'department'
                            value: 'hr'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '25274bd6fd6246e68c56a609206d8a5e'
                        key: {
                            name: 'x_1595389_employee_onboarding_request'
                            element: 'phone'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '25a75e371a4340c290bcead302d547d1'
                        key: {
                            name: 'x_1595389_employee_policy_acknowledgment'
                            element: 'digital_signature'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '25cd3f4b54be4b449e39ce90ad76c6ae'
                        key: {
                            name: 'x_1595389_employee_policy_acknowledgment'
                            element: 'ip_address'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '25f7c2fee73e45d4a7df14b73323bc9f'
                        key: {
                            name: 'x_1595389_employee_onboarding_request'
                            element: 'progress_percentage'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '26bae90b8e7d47f889d0cd60ca325727'
                        key: {
                            name: 'x_1595389_employee_policy_acknowledgment'
                            element: 'policy_name'
                            value: 'social_media'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '26d2d53fc6bc4b9e86ee883fda8b0fdd'
                        key: {
                            name: 'x_1595389_employee.hr_manager'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '26efba9f739343c08159d4886c8c654b'
                        key: {
                            name: 'x_1595389_employee_device_request'
                            element: 'approved_by'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '2733789288e94efea89065596376d745'
                        key: {
                            name: 'x_1595389_employee_offboarding_request'
                            element: 'termination_reason'
                            value: 'end_of_contract'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '2823fa86755e4d8cb88599307c3b3316'
                        key: {
                            name: 'x_1595389_employee.manager'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2b782d5ba7bf426c950be39c55aeae6e'
                        key: {
                            name: 'x_1595389_employee_offboarding_request'
                            element: 'exit_interview_completed'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2ba1e61d111242a4b21e93a1df769a73'
                        key: {
                            name: 'x_1595389_employee_offboarding_request'
                            element: 'department'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2c4786631a4f40af83f71ee0e1c6810e'
                        key: {
                            name: 'x_1595389_employee_policy_acknowledgment'
                            element: 'policy_name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '2d47fc1ae791493a89f38f5e170998a4'
                        key: {
                            name: 'x_1595389_employee_onboarding_request'
                            element: 'department'
                            value: 'legal'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2dfdd82b14114350803b0e6e99f347a7'
                        key: {
                            name: 'x_1595389_employee_access_request'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '2f723c365aa84e25a4355f72d4e9cc9c'
                        key: {
                            name: 'x_1595389_employee_device_request'
                            element: 'device_type'
                            value: 'webcam'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2f7729fc30cc4f3593c6b35e4e3fcfea'
                        key: {
                            name: 'x_1595389_employee_onboarding_request'
                            element: 'employee_id'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '33d5e167197e46a2be9cff483e30aca9'
                        key: {
                            name: 'x_1595389_employee_offboarding_request'
                            element: 'benefits_terminated'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '33e6c4945647457a984c85531639aae3'
                        key: {
                            name: 'x_1595389_employee_offboarding_request'
                            element: 'notes'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '351e850e8d9245fbb97545553feaafc8'
                        key: {
                            name: 'x_1595389_employee_policy_acknowledgment'
                            element: 'status'
                            value: 'waived'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '36d8b6bbceb34e6c880d953ecfc4a76f'
                        key: {
                            name: 'x_1595389_employee_onboarding_request'
                            element: 'employee_name'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '37773154b70c4aa7b40912ca91ba36f4'
                        key: {
                            name: 'x_1595389_employee_access_request'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '38a0cb5e81614bd2b72f42d3132bc4f8'
                        key: {
                            name: 'x_1595389_employee_offboarding_request'
                            element: 'position'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3b2f58e046ad43ff98522f637ec66822'
                        key: {
                            name: 'x_1595389_employee_access_request'
                            element: 'access_type'
                            value: 'vpn_access'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3bfaab89bec44018980b5313799ea1af'
                        key: {
                            name: 'x_1595389_employee_device_request'
                            element: 'device_model'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3e739bb54d2641b29c944dceabf3f31f'
                        key: {
                            name: 'x_1595389_employee_onboarding_request'
                            element: 'priority'
                            value: 'urgent'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3f897cb93b8445da9abf50db091aac26'
                        key: {
                            name: 'x_1595389_employee_onboarding_request'
                            element: 'manager_completed'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3fa1908713114d50b1b6806cae9b9077'
                        key: {
                            name: 'x_1595389_employee_offboarding_request'
                            element: 'priority'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '417b79429a334949891bd7419f64619a'
                        key: {
                            name: 'x_1595389_employee_policy_acknowledgment'
                            element: 'acknowledged_by'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '41a21f47c5ac4ede97cc6aff082b56f3'
                        key: {
                            name: 'x_1595389_employee_offboarding_request'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '42361f7952ca4d5783822ca7d708624c'
                        key: {
                            name: 'x_1595389_employee_onboarding_request'
                            element: 'status'
                            value: 'in_progress'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '42bdd0e6e02c46c6be47ab2b4b05c8a3'
                        key: {
                            name: 'x_1595389_employee.it_admin'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '433f198d5ea54f6284120ed4a7197dae'
                        key: {
                            name: 'x_1595389_employee_onboarding_request'
                            element: 'employment_type'
                            value: 'part_time'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '43af1238a4bc4a00a2e905a53f736049'
                        key: {
                            name: 'x_1595389_employee_offboarding_request'
                            element: 'status'
                            value: 'completed'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '44969d0c579b417caa9e5be96060d191'
                        key: {
                            name: 'x_1595389_employee_device_request'
                            element: 'priority'
                        }
                    },
                    {
                        table: 'sys_number'
                        id: '46da8561335c456fb5349f00ab5d9eaf'
                        key: {
                            category: 'x_1595389_employee_onboarding_request'
                            prefix: 'ONB'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '489948b2eadc49a099879901680e8c7e'
                        key: {
                            name: 'x_1595389_employee_device_request'
                            element: 'device_type'
                            value: 'desktop'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '499a1ac0a6574330a603f79fd53e5550'
                        key: {
                            name: 'x_1595389_employee_access_request'
                            element: 'access_type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4a9ff847f09f45ce82330207756fe804'
                        key: {
                            name: 'x_1595389_employee_device_request'
                            element: 'approved_by'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '4ba91f4894564f14a92a2055da2e530c'
                        key: {
                            name: 'x_1595389_employee_onboarding_request'
                            element: 'department'
                            value: 'finance'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4becbf7272fb4ef6bc1f4ca9bd659688'
                        key: {
                            name: 'x_1595389_employee_device_request'
                            element: 'quantity'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4c9912b5c51640d18b678c695ba1ed84'
                        key: {
                            name: 'x_1595389_employee_device_request'
                            element: 'notes'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '4d64934de8644cb18791a0a2e5edf338'
                        key: {
                            name: 'x_1595389_employee_access_request'
                            element: 'status'
                            value: 'revoked'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4d82d38a04504305b509118109863bbe'
                        key: {
                            name: 'x_1595389_employee_access_request'
                            element: 'expiry_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4fc079f97597492c856b6ad0eacb6af4'
                        key: {
                            name: 'x_1595389_employee_access_request'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4fe2042387594ea387f796598effedea'
                        key: {
                            name: 'x_1595389_employee_onboarding_request'
                            element: 'manager'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '5172829a61a441e6a1fb542724f034e2'
                        key: {
                            name: 'x_1595389_employee_onboarding_request'
                            element: 'status'
                            value: 'pending'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '51d985534a994bf98333735d571be650'
                        key: {
                            name: 'x_1595389_employee_onboarding_request'
                            element: 'position'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5212b1ba74ae473492d3e8d6249b8d35'
                        key: {
                            name: 'x_1595389_employee_policy_acknowledgment'
                            element: 'onboarding_request'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '5273766e23984a6bb45f3432483d3a4f'
                        key: {
                            name: 'x_1595389_employee_offboarding_request'
                            element: 'priority'
                            value: 'medium'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '527e9e05559e4f8a87a338673812f2ea'
                        key: {
                            name: 'x_1595389_employee_onboarding_request'
                            element: 'it_completed'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '52d4f912501647c2b099b11cffa4440c'
                        key: {
                            name: 'x_1595389_employee_onboarding_request'
                            element: 'employment_type'
                            value: 'full_time'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '53a09cd078864886a80da5dba9eee88b'
                        key: {
                            name: 'x_1595389_employee_policy_acknowledgment'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '55967a30b8b3430abe5e1cc365410d3d'
                        key: {
                            name: 'x_1595389_employee_access_request'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '564acb7dd6724a96aaa8298a532e219a'
                        key: {
                            name: 'x_1595389_employee_access_request'
                            element: 'priority'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '5928df6716674e29943a9d6e6e962e7a'
                        key: {
                            name: 'x_1595389_employee_policy_acknowledgment'
                            element: 'policy_name'
                            value: 'safety'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '593865272ace4916ac7000ec6199e816'
                        key: {
                            name: 'x_1595389_employee.employee'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '59436d90b4694219b3119203ad0d904a'
                        key: {
                            name: 'x_1595389_employee_offboarding_request'
                            element: 'employee_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '5ab3592567e44c0e961b82665a267d41'
                        key: {
                            name: 'x_1595389_employee_device_request'
                            element: 'device_type'
                            value: 'headset'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5bbd3128fa8e4eed9725dd461e372b19'
                        key: {
                            name: 'x_1595389_employee_access_request'
                            element: 'notes'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5d38997337b940368fcc8f38a214c1fe'
                        key: {
                            name: 'x_1595389_employee_onboarding_request'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '5e203326f9194d7ea4fd5914192d48ff'
                        key: {
                            name: 'x_1595389_employee_offboarding_request'
                            element: 'priority'
                            value: 'low'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '5f8ac29b4b1a4f5b83207e8f0496c6d8'
                        key: {
                            name: 'x_1595389_employee_offboarding_request'
                            element: 'status'
                            value: 'access_revoked'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '5fe13535ce4448b2a99ceb4ed71e5868'
                        key: {
                            name: 'x_1595389_employee_device_request'
                            element: 'device_type'
                            value: 'mouse'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '602357ddfb1d48898c820082ad734856'
                        key: {
                            name: 'x_1595389_employee_access_request'
                            element: 'access_type'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '6263f759b99f43b7b10b95f31b0fdc09'
                        key: {
                            name: 'x_1595389_employee_access_request'
                            element: 'status'
                            value: 'provisioned'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '67e4772d705d41fdbf33f9269493cfd0'
                        key: {
                            name: 'x_1595389_employee_device_request'
                            element: 'assigned_asset_tag'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '67fa8849ce1f4453a4f82a6c09ee6bd7'
                        key: {
                            name: 'x_1595389_employee_policy_acknowledgment'
                            element: 'priority'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6862ba6b507c4d3fb941e64503b22d1b'
                        key: {
                            name: 'x_1595389_employee_onboarding_request'
                            element: 'start_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '6a92348d4a5c4a60bcd2303c46d68ef2'
                        key: {
                            name: 'x_1595389_employee_device_request'
                            element: 'status'
                            value: 'delivered'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6b388dfd710b438087e8ce3a444d40aa'
                        key: {
                            name: 'x_1595389_employee_onboarding_request'
                            element: 'start_date'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6b728d826cef4d9b9a945916259aea59'
                        key: {
                            name: 'x_1595389_employee_policy_acknowledgment'
                            element: 'description'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '6c089d4d9661465ba135e09455ff1fcc'
                        key: {
                            name: 'x_1595389_employee_device_request'
                            element: 'status'
                            value: 'ordered'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '6c2ba7762e7c4d0897c3c5d650d172a7'
                        key: {
                            name: 'x_1595389_employee_access_request'
                            element: 'status'
                            value: 'approved'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '6c6bff9a63d24d93a1228b6bafde7a32'
                        key: {
                            name: 'x_1595389_employee.hr_specialist'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6e744b81830541659c43a37ba2fe3bd1'
                        key: {
                            name: 'x_1595389_employee_policy_acknowledgment'
                            element: 'status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7092b8ed52b14a98a4f68e1d607b987d'
                        key: {
                            name: 'x_1595389_employee_policy_acknowledgment'
                            element: 'ip_address'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '71d327ebf3f143049b42287d167ad8e8'
                        key: {
                            name: 'x_1595389_employee_onboarding_request'
                            element: 'department'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7357e854f3c94ff181f8ab22d2c3ab21'
                        key: {
                            name: 'x_1595389_employee_onboarding_request'
                            element: 'location'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '73c1183899894ff897e6324bdadd922d'
                        key: {
                            name: 'x_1595389_employee_policy_acknowledgment'
                            element: 'status'
                            value: 'pending'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '74394ff1d1834873885e85b11441c69b'
                        key: {
                            name: 'x_1595389_employee_policy_acknowledgment'
                            element: 'onboarding_request'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '76bc468535e440719836ebbc99d16c66'
                        key: {
                            name: 'x_1595389_employee_offboarding_request'
                            element: 'last_working_day'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '77d68d4ec5104454b57ccee42b0600cc'
                        key: {
                            name: 'x_1595389_employee_onboarding_request'
                            element: 'status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '78ded98c3ee6437a9bc146854c688ce2'
                        key: {
                            name: 'x_1595389_employee_policy_acknowledgment'
                            element: 'policy_name'
                            value: 'code_of_conduct'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '792b0923eef24071b6326f7a44ef3934'
                        key: {
                            name: 'x_1595389_employee_offboarding_request'
                            element: 'employee_name'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '7a2a687fa72941ae8e34d8330bfccd7d'
                        key: {
                            name: 'x_1595389_employee_device_request'
                            element: 'device_type'
                            value: 'mobile_phone'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7a2e5305426546f2befaba17d30470a0'
                        key: {
                            name: 'x_1595389_employee_access_request'
                            element: 'justification'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7b3ecd74cd544fb5858f6698bcb703b7'
                        key: {
                            name: 'x_1595389_employee_device_request'
                            element: 'justification'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7ede1d02b22a4a469054316ea61d2938'
                        key: {
                            name: 'x_1595389_employee_device_request'
                            element: 'device_model'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7f1df3a712e64e3995ae87b1d2e84176'
                        key: {
                            name: 'x_1595389_employee_device_request'
                            element: 'notes'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '7f4fa9021dce416aa43d10da55935089'
                        key: {
                            name: 'x_1595389_employee_device_request'
                            element: 'device_type'
                            value: 'docking_station'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '80f062633a9f4d219d6a2379e27d28d6'
                        key: {
                            name: 'x_1595389_employee_device_request'
                            element: 'status'
                            value: 'pending'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '81a93e35c9704d739959dd06f8abaeeb'
                        key: {
                            name: 'x_1595389_employee_offboarding_request'
                            element: 'employee_id'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '8216afcd170f4e769a2a24175701cef6'
                        key: {
                            name: 'x_1595389_employee_policy_acknowledgment'
                            element: 'policy_name'
                            value: 'data_privacy'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '8237e7c9b3ec479c90420f56c85887e6'
                        key: {
                            name: 'x_1595389_employee_onboarding_request'
                            element: 'department'
                            value: 'operations'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8243379491104eb5b5063bb689d02f6c'
                        key: {
                            name: 'x_1595389_employee_access_request'
                            element: 'system_name'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8377ac05c63f483f9d6d2c2731ad8020'
                        key: {
                            name: 'x_1595389_employee_offboarding_request'
                            element: 'progress_percentage'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '85a74f16c0234c97b5b1338264e8f8cc'
                        key: {
                            name: 'x_1595389_employee_policy_acknowledgment'
                            element: 'acknowledgment_required'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '86b53f45b9564c7b84d22abc46b5fbe1'
                        key: {
                            name: 'x_1595389_employee_device_request'
                            element: 'priority'
                            value: 'urgent'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '898d383b45bf410db9783aa550db92cc'
                        key: {
                            name: 'x_1595389_employee_access_request'
                            element: 'status'
                            value: 'verified'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '89e2171dcc064cae9b5cca962b112c11'
                        key: {
                            name: 'x_1595389_employee_onboarding_request'
                            element: 'employee_name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '89e51366efaa47d09d126b0e0c533e35'
                        key: {
                            name: 'x_1595389_employee_device_request'
                            element: 'quantity'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8a98634b7b0940ebb4692a3b3cdd0ad2'
                        key: {
                            name: 'x_1595389_employee_offboarding_request'
                            element: 'employee_name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '8b355432bd934ffe96099b852b083b4a'
                        key: {
                            name: 'x_1595389_employee_offboarding_request'
                            element: 'priority'
                            value: 'high'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8c40e43a73e940a9b775e5901386c4db'
                        key: {
                            name: 'x_1595389_employee_policy_acknowledgment'
                            element: 'acknowledged'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8c810b847fd64f9c91febd619536eebc'
                        key: {
                            name: 'x_1595389_employee_offboarding_request'
                            element: 'termination_reason'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8f38a388d8544559887015a4abdfee27'
                        key: {
                            name: 'x_1595389_employee_onboarding_request'
                            element: 'hr_completed'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '90cdb4c55e1a4db5bfcf3347f8aca915'
                        key: {
                            name: 'x_1595389_employee_onboarding_request'
                            element: 'status'
                            value: 'cancelled'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '91fb35d68c7f4b7e98e823165e7979e0'
                        key: {
                            name: 'x_1595389_employee_policy_acknowledgment'
                            element: 'status'
                            value: 'acknowledged'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '929d7ea7c16241409fa7654a850d1bd2'
                        key: {
                            name: 'x_1595389_employee_policy_acknowledgment'
                            element: 'policy_name'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9309daadc2834e289bd6e80991a16c86'
                        key: {
                            name: 'x_1595389_employee_onboarding_request'
                            element: 'it_completed'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '94bb615cc9de4ac1b593d3c6fb86728c'
                        key: {
                            name: 'x_1595389_employee_policy_acknowledgment'
                            element: 'acknowledged_by'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '94d944aba40d4bb28a73fbafbca66291'
                        key: {
                            name: 'x_1595389_employee_access_request'
                            element: 'access_type'
                            value: 'building_access'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '96a84180baf942a3a8c46d7c1a6e3bf0'
                        key: {
                            name: 'x_1595389_employee_device_request'
                            element: 'status'
                            value: 'approved'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '97aa202e6fcb4b26beb63d9d43f47727'
                        key: {
                            name: 'x_1595389_employee_offboarding_request'
                            element: 'manager'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '97b0710b853b416091d6fd6bda8d3539'
                        key: {
                            name: 'x_1595389_employee_access_request'
                            element: 'priority'
                            value: 'urgent'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '97bc789b492946a2a5095bfd5f8be80d'
                        key: {
                            name: 'x_1595389_employee_access_request'
                            element: 'access_type'
                            value: 'security_groups'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '988bde3b0d9247b2bb902da3e5012dce'
                        key: {
                            name: 'x_1595389_employee_access_request'
                            element: 'access_level'
                            value: 'read_only'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '9965a657a6b8400092818c9a9d2111c3'
                        key: {
                            name: 'x_1595389_employee_onboarding_request'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '99ca57539ea446d082e73b7a6331e48b'
                        key: {
                            name: 'x_1595389_employee_onboarding_request'
                            element: 'email'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9ad15b81e9a54731a0fdf8da8cc7c7d8'
                        key: {
                            name: 'x_1595389_employee_onboarding_request'
                            element: 'phone'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9b0a30b6de8541ae9931af1dc4a4447f'
                        key: {
                            name: 'x_1595389_employee_policy_acknowledgment'
                            element: 'digital_signature'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9bdd3a7e48474ec4bf8a1f08430ce79d'
                        key: {
                            name: 'x_1595389_employee_device_request'
                            element: 'requested_by'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9d062d8ed456405e9aa587d25bb47a3e'
                        key: {
                            name: 'x_1595389_employee_device_request'
                            element: 'device_type'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9d8e8c179b804a4a81b7084104e79344'
                        key: {
                            name: 'x_1595389_employee_device_request'
                            element: 'onboarding_request'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9e0f1e5cb9a84286b6afafc9522aecae'
                        key: {
                            name: 'x_1595389_employee_policy_acknowledgment'
                            element: 'policy_version'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '9e729a182f47494ea5444381e3fa32a8'
                        key: {
                            name: 'x_1595389_employee_access_request'
                            element: 'access_type'
                            value: 'email_account'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a09a93c5356247e0a7b70f7943dd0e39'
                        key: {
                            name: 'x_1595389_employee_device_request'
                            element: 'assigned_asset_tag'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a17040a2e8ac4864ac19729e34c8c568'
                        key: {
                            name: 'x_1595389_employee_onboarding_request'
                            element: 'employment_type'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a1c7060e9dd44c048c81b2d518982553'
                        key: {
                            name: 'x_1595389_employee_access_request'
                            element: 'justification'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a247f5791de24d91b0e8fcc62ecd950a'
                        key: {
                            name: 'x_1595389_employee_device_request'
                            element: 'device_type'
                            value: 'tablet'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a2add244cc094fcfb3d50f959e62bce7'
                        key: {
                            name: 'x_1595389_employee_policy_acknowledgment'
                            element: 'status'
                            value: 'expired'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a595dedc14064ec3aa69149aa43270e5'
                        key: {
                            name: 'x_1595389_employee_offboarding_request'
                            element: 'priority'
                            value: 'urgent'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a7b2e5a3e491444ba52f870dbe1c4c69'
                        key: {
                            name: 'x_1595389_employee_access_request'
                            element: 'system_name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a8604a4655f544fc992d898fbf6fe55d'
                        key: {
                            name: 'x_1595389_employee_offboarding_request'
                            element: 'notes'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a89c8b8cf1f34595a320b5376fedc306'
                        key: {
                            name: 'x_1595389_employee_policy_acknowledgment'
                            element: 'policy_name'
                            value: 'acceptable_use'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a8a4b228f7c546cc8b24ca6cebb78d89'
                        key: {
                            name: 'x_1595389_employee_offboarding_request'
                            element: 'department'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'aae1edbafef946d387036dc0899210d0'
                        key: {
                            name: 'x_1595389_employee_onboarding_request'
                            element: 'email'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'aaed4e54dcf64551984c42596148619d'
                        key: {
                            name: 'x_1595389_employee_policy_acknowledgment'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ab8f6476d4ff46178cc88fdd0ed68b70'
                        key: {
                            name: 'x_1595389_employee_onboarding_request'
                            element: 'notes'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'abca4101d98d42339255c591b467caeb'
                        key: {
                            name: 'x_1595389_employee_offboarding_request'
                            element: 'employee'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'adb4811f3eb14da38b4a7e36cd5ac637'
                        key: {
                            name: 'x_1595389_employee_onboarding_request'
                            element: 'department'
                            value: 'it'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ae38758eebf44fdfb4ba4e8d80a5a1fb'
                        key: {
                            name: 'x_1595389_employee_access_request'
                            element: 'provisioning_date'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'af2aa5ea52584e2083d6b99fca6fe737'
                        key: {
                            name: 'x_1595389_employee_offboarding_request'
                            element: 'last_working_day'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b032c2623fe24475b7b0f84d285db81a'
                        key: {
                            name: 'x_1595389_employee_policy_acknowledgment'
                            element: 'notes'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b1ca5b7f20174434a731f52cb1026398'
                        key: {
                            name: 'x_1595389_employee_onboarding_request'
                            element: 'department'
                            value: 'marketing'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b2af0e5339f34dd9bffb1dc9aff8015b'
                        key: {
                            name: 'x_1595389_employee_device_request'
                            element: 'priority'
                            value: 'medium'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b3a3a75b2e47497db53e622be1566662'
                        key: {
                            name: 'x_1595389_employee_offboarding_request'
                            element: 'priority'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b4eca566c7d848e78a90564de9b70966'
                        key: {
                            name: 'x_1595389_employee_onboarding_request'
                            element: 'status'
                            value: 'policies_acknowledged'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b4f206537e134de9b610171d17d15302'
                        key: {
                            name: 'x_1595389_employee_access_request'
                            element: 'notes'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b5557a0e356d49d2beea6694f50cf870'
                        key: {
                            name: 'x_1595389_employee_policy_acknowledgment'
                            element: 'policy_name'
                            value: 'employee_handbook'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'b64a35bee18d4256b66a439e35410e99'
                        key: {
                            name: 'x_1595389_employee_onboarding_request'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b94008877ca84cdb98f759c9f5874cb9'
                        key: {
                            name: 'x_1595389_employee_device_request'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'bb23071e7bd0403a830b1c48bba23317'
                        key: {
                            name: 'x_1595389_employee_policy_acknowledgment'
                            element: 'notes'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'bbbef21bb937475da5cf936d5c6932ec'
                        key: {
                            name: 'x_1595389_employee_offboarding_request'
                            element: 'termination_reason'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'bc64695da1e54906b72e7673d69ee847'
                        key: {
                            name: 'x_1595389_employee_device_request'
                            element: 'onboarding_request'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'bc9e41d1a6e14735be16a93d32a053bd'
                        key: {
                            name: 'x_1595389_employee_device_request'
                            element: 'delivery_date'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'bd07fe02d7d24bd38516fc06c02aa84e'
                        key: {
                            name: 'x_1595389_employee_access_request'
                            element: 'priority'
                            value: 'high'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'bdda2d4a44a8436ab3ab08b6a8f33242'
                        key: {
                            name: 'x_1595389_employee_offboarding_request'
                            element: 'manager'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'bdeac00c1a4a4d45adc224b52c592e07'
                        key: {
                            name: 'x_1595389_employee_offboarding_request'
                            element: 'termination_reason'
                            value: 'retirement'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'be661aae23b442d7b8c5363bd83cb45c'
                        key: {
                            name: 'x_1595389_employee_policy_acknowledgment'
                            element: 'policy_name'
                            value: 'harassment'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'be83463730a042c78d2c474b03d910b5'
                        key: {
                            name: 'x_1595389_employee_device_request'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'bebb02ee92c8463da5c0603ffbb8b004'
                        key: {
                            name: 'x_1595389_employee_onboarding_request'
                            element: 'priority'
                            value: 'low'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'bff3f76013f8473d851ce4809a033b50'
                        key: {
                            name: 'x_1595389_employee_offboarding_request'
                            element: 'exit_interview_completed'
                            language: 'en'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'c0e4abdc79ab44b8924fe30675fef6e8'
                        key: {
                            name: 'x_1595389_employee_device_request'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'c1125ec07f244ab696b8c3c6e2416f58'
                        key: {
                            name: 'x_1595389_employee_offboarding_request'
                            element: 'status'
                            value: 'assets_collected'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'c25eeda9da2d41fcbe1d9074b232b384'
                        key: {
                            name: 'x_1595389_employee_policy_acknowledgment'
                            element: 'priority'
                            value: 'critical'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c289a66a5ca84a22a38d7eb4308ae8fb'
                        key: {
                            name: 'x_1595389_employee_access_request'
                            element: 'requested_by'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'c4a8e8fb975b41ac992b5a6cce30b72c'
                        key: {
                            name: 'x_1595389_employee_access_request'
                            element: 'access_level'
                            value: 'admin'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c4b1eae2272a400c8f33d5762c3b9380'
                        key: {
                            name: 'x_1595389_employee_onboarding_request'
                            element: 'manager'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'c75550a25ea245fbb8e09a1c1c154eed'
                        key: {
                            name: 'x_1595389_employee_offboarding_request'
                            element: 'status'
                            value: 'cancelled'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c757f8ce9b00486ca6a8b530fd10214a'
                        key: {
                            name: 'x_1595389_employee_policy_acknowledgment'
                            element: 'priority'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c8ad2b6f704449adab05b10ca4da6436'
                        key: {
                            name: 'x_1595389_employee_access_request'
                            element: 'access_level'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_number'
                        id: 'cb1e4858f45d4041a1316f86875093b4'
                        key: {
                            category: 'x_1595389_employee_offboarding_request'
                            prefix: 'OFF'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'cb27762fe2fd45bea44b58860d9f58fe'
                        key: {
                            name: 'x_1595389_employee_device_request'
                            element: 'status'
                            value: 'assigned'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'cbc6b718fb8746b8bf672de1b9f59822'
                        key: {
                            name: 'x_1595389_employee_onboarding_request'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'cda0513865a844e39857c0b713d4964a'
                        key: {
                            name: 'x_1595389_employee_policy_acknowledgment'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd02d1292a0c348bdbec9e339bd0c48a2'
                        key: {
                            name: 'x_1595389_employee_access_request'
                            element: 'onboarding_request'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd04487a197ed4ace8268fb70ab9e7141'
                        key: {
                            name: 'x_1595389_employee_offboarding_request'
                            element: 'final_payroll_processed'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd06337a7b43d4c969ae9f78263af78d5'
                        key: {
                            name: 'x_1595389_employee_offboarding_request'
                            element: 'knowledge_transfer_completed'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd18e7b63c5134031b0f3e769cec8086d'
                        key: {
                            name: 'x_1595389_employee_onboarding_request'
                            element: 'notes'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'd1ab2e6a0dea49118586af0dddc6688a'
                        key: {
                            name: 'x_1595389_employee_access_request'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd1b080c8775a4e2a91e8a6eed2199105'
                        key: {
                            name: 'x_1595389_employee_access_request'
                            element: 'access_type'
                            value: 'parking'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd318dd8f02384e6e88fc1afbbde3ac0f'
                        key: {
                            name: 'x_1595389_employee_onboarding_request'
                            element: 'employment_type'
                            value: 'intern'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd61bb4f09bb840608067d7609794672b'
                        key: {
                            name: 'x_1595389_employee_offboarding_request'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd78af78af74b43959449e3f6c65325b7'
                        key: {
                            name: 'x_1595389_employee_onboarding_request'
                            element: 'status'
                            value: 'devices_requested'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd80485c1c11d4486adf1925ad449ff1c'
                        key: {
                            name: 'x_1595389_employee_offboarding_request'
                            element: 'termination_reason'
                            value: 'layoff'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd9b78667dfb04dcbacbf76a80a0f0a0b'
                        key: {
                            name: 'x_1595389_employee_onboarding_request'
                            element: 'priority'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'da3d3a0f074b47a687b81ae04c91e39f'
                        key: {
                            name: 'x_1595389_employee_offboarding_request'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'da89a2ab2eae4eb9b28c9d16f127f295'
                        key: {
                            name: 'x_1595389_employee_onboarding_request'
                            element: 'priority'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'dac452c0a6cd45b0a769de4cd18c25a3'
                        key: {
                            name: 'x_1595389_employee_policy_acknowledgment'
                            element: 'priority'
                            value: 'high'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'dc536b351ee64f0896dbb38cc190ce39'
                        key: {
                            name: 'x_1595389_employee_access_request'
                            element: 'access_type'
                            value: 'application_access'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'dd8e7197ccf944049f6b7e7d4f4d3a1d'
                        key: {
                            name: 'x_1595389_employee_policy_acknowledgment'
                            element: 'policy_name'
                            value: 'remote_work'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'de2c6c21523a412eaa132d5876b72ae4'
                        key: {
                            name: 'x_1595389_employee_onboarding_request'
                            element: 'hr_completed'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'dfe96f020cb54013bc73189c94121bf2'
                        key: {
                            name: 'x_1595389_employee_device_request'
                            element: 'priority'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e089c0393148446584f1e32bd9c346ba'
                        key: {
                            name: 'x_1595389_employee_onboarding_request'
                            element: 'department'
                            value: 'engineering'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e11a314e4f034ee9a5bef7aea3619306'
                        key: {
                            name: 'x_1595389_employee_access_request'
                            element: 'status'
                            value: 'rejected'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e3490dfc102b470a86e2c3df7b0ff5be'
                        key: {
                            name: 'x_1595389_employee_access_request'
                            element: 'status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e36bd855d2204b8399014fd9859772d2'
                        key: {
                            name: 'x_1595389_employee_access_request'
                            element: 'status'
                            value: 'pending'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e4294303c5bc4b61b5d765a4b4898b26'
                        key: {
                            name: 'x_1595389_employee_access_request'
                            element: 'access_type'
                            value: 'system_access'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e4aaec0a5d5f47bdbf00e72936f5be78'
                        key: {
                            name: 'x_1595389_employee_device_request'
                            element: 'status'
                            value: 'rejected'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e4b95209a4964a65a5fc762d308ee0b8'
                        key: {
                            name: 'x_1595389_employee_access_request'
                            element: 'requested_by'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e5e82764df0d48baace4ee4d374d8749'
                        key: {
                            name: 'x_1595389_employee_access_request'
                            element: 'provisioned_by'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e7077cc2746c4944baec095f177598f9'
                        key: {
                            name: 'x_1595389_employee_device_request'
                            element: 'status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e87608a6be0b4229a946a33023b8dafb'
                        key: {
                            name: 'x_1595389_employee_policy_acknowledgment'
                            element: 'priority'
                            value: 'low'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'eb4c7e73c36c4d338a8fdc259b01c774'
                        key: {
                            name: 'x_1595389_employee_offboarding_request'
                            element: 'status'
                            value: 'documentation_complete'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ebd67180ec2e4bfb8d30a5e58db37e93'
                        key: {
                            name: 'x_1595389_employee_policy_acknowledgment'
                            element: 'priority'
                            value: 'medium'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ecc9c308f8ac4d1d8351cf6088dce91d'
                        key: {
                            name: 'x_1595389_employee_access_request'
                            element: 'access_type'
                            value: 'active_directory'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ed95fb8899d04dba923142b6ab08053e'
                        key: {
                            name: 'x_1595389_employee_access_request'
                            element: 'provisioned_by'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ef70b1aaa48940898bd78eda0e759cb1'
                        key: {
                            name: 'x_1595389_employee_onboarding_request'
                            element: 'employment_type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f0a0b86232f74b3b98b2f72aa535d527'
                        key: {
                            name: 'x_1595389_employee_device_request'
                            element: 'priority'
                            value: 'low'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f3ab4c4d79fa4308aab3141f8f296719'
                        key: {
                            name: 'x_1595389_employee_access_request'
                            element: 'access_level'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f48af7087b5c479c85864946773cf9ef'
                        key: {
                            name: 'x_1595389_employee_onboarding_request'
                            element: 'status'
                            value: 'completed'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f4e4fd2f00864621931c293eca6635ee'
                        key: {
                            name: 'x_1595389_employee_device_request'
                            element: 'device_type'
                            value: 'keyboard'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'f6478ffad3ac418dbb612d443eddb1d9'
                        key: {
                            name: 'x_1595389_employee_device_request'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f89a6dd1b3884eec9016d34aff091e5e'
                        key: {
                            name: 'x_1595389_employee_onboarding_request'
                            element: 'priority'
                            value: 'high'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f9af744dc3fb40acb2e520c513182ca6'
                        key: {
                            name: 'x_1595389_employee_onboarding_request'
                            element: 'employee_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'fa29831a9aa64e6d9b35ee3176d59e09'
                        key: {
                            name: 'x_1595389_employee_offboarding_request'
                            element: 'final_payroll_processed'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'fc4c36c5a9ad4533bd29996302d7e74c'
                        key: {
                            name: 'x_1595389_employee_onboarding_request'
                            element: 'progress_percentage'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'fca6689cfe5e465badb0279c8d993712'
                        key: {
                            name: 'x_1595389_employee_policy_acknowledgment'
                            element: 'description'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'fd3d82f3823142e69cd666ed1f9d6aa8'
                        key: {
                            name: 'x_1595389_employee_policy_acknowledgment'
                            element: 'acknowledged'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'fd44ad24ed094227b26d13e5d88aa3cf'
                        key: {
                            name: 'x_1595389_employee_access_request'
                            element: 'provisioning_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'fda23837e8b14710800abcc0eff3089c'
                        key: {
                            name: 'x_1595389_employee_access_request'
                            element: 'access_level'
                            value: 'read_write'
                        }
                    },
                ]
            }
        }
    }
}
